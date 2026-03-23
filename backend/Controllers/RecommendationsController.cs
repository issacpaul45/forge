using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RecommendationsController : ControllerBase
{
    private readonly AppDbContext _context;

    public RecommendationsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("{userId}")]
    public async Task<ActionResult<IEnumerable<Opportunity>>> GetRecommendations(int userId)
    {
        var user = await _context.Users
            .Include(u => u.Skills)
            .FirstOrDefaultAsync(u => u.Id == userId);

        if (user == null)
        {
            return NotFound("User not found");
        }

        // Build a Smart Recommendation Engine
        // -------------------------------------
        // If the user has no skills, return the newest opportunities as a fallback
        if (user.Skills == null || user.Skills.Count == 0)
        {
            var fallback = await _context.Opportunities
                .OrderByDescending(o => o.Id) // Assume newer is better
                .Take(3)
                .ToListAsync();
            return fallback;
        }

        var allOpportunities = await _context.Opportunities.ToListAsync();
        var recommended = new List<(Opportunity Opp, int Score)>();

        foreach (var opp in allOpportunities)
        {
            int score = 0;
            string titleLower = opp.Title.ToLower();
            string descLower = opp.Description.ToLower();

            foreach (var skill in user.Skills)
            {
                string skillNameLower = skill.Name.ToLower();
                
                // Weight the title heavily (x10 multiplier on the skill level)
                if (titleLower.Contains(skillNameLower))
                {
                    score += skill.Level * 10;
                }

                // Weight the description moderately (x2 multiplier)
                if (descLower.Contains(skillNameLower))
                {
                    score += skill.Level * 2;
                }
            }

            // Only recommend if they scored at least something
            if (score > 0)
            {
                recommended.Add((opp, score));
            }
        }

        // Sort by score descending and take top 3
        var bestMatches = recommended
            .OrderByDescending(r => r.Score)
            .Take(3)
            .Select(r => r.Opp)
            .ToList();

        // If the algorithm found fewer than 3 matches, pad with newest opportunities
        if (bestMatches.Count < 3)
        {
            var existingIds = bestMatches.Select(b => b.Id).ToList();
            var padding = await _context.Opportunities
                .Where(o => !existingIds.Contains(o.Id))
                .OrderByDescending(o => o.Id)
                .Take(3 - bestMatches.Count)
                .ToListAsync();
            bestMatches.AddRange(padding);
        }

        return bestMatches;
    }
}
