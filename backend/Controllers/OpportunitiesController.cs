using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OpportunitiesController : ControllerBase
{
    private readonly AppDbContext _context;

    public OpportunitiesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Opportunity>>> GetOpportunities([FromQuery] string? type)
    {
        IQueryable<Opportunity> query = _context.Opportunities;

        if (!string.IsNullOrEmpty(type))
        {
            query = query.Where(o => o.Type.ToLower() == type.ToLower());
        }

        return await query.ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Opportunity>> GetOpportunity(int id)
    {
        var opportunity = await _context.Opportunities.FindAsync(id);

        if (opportunity == null)
        {
            return NotFound();
        }

        return opportunity;
    }

    [HttpPost]
    public async Task<ActionResult<Opportunity>> PostOpportunity(Opportunity opportunity)
    {
        _context.Opportunities.Add(opportunity);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetOpportunities), new { id = opportunity.Id }, opportunity);
    }
}
