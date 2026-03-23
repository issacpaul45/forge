using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SkillsController : ControllerBase
{
    private readonly AppDbContext _context;

    public SkillsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPatch("{id}/practice")]
    public async Task<IActionResult> LogPracticeSession(int id)
    {
        var skill = await _context.StudentSkills.FindAsync(id);
        if (skill == null) return NotFound();

        // Increment level by 1, max 5
        if (skill.Level < 5) skill.Level += 1;
        await _context.SaveChangesAsync();

        return Ok(skill);
    }

    [HttpGet("suggestions")]
    public async Task<IActionResult> GetSkillSuggestions()
    {
        // Get unique skill names across all users for autocomplete
        var skills = await _context.StudentSkills
            .Select(s => s.Name)
            .Distinct()
            .OrderBy(n => n)
            .ToListAsync();

        return Ok(skills);
    }

    [HttpPost]
    public async Task<IActionResult> AddSkill([FromBody] AddSkillDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Name)) return BadRequest(new { message = "Skill name is required" });

        var user = await _context.Users.Include(u => u.Skills).FirstOrDefaultAsync(u => u.Id == dto.UserId);
        if (user == null) return NotFound(new { message = "User not found" });

        // Check if user already has this exact skill (case insensitive)
        var existingSkill = user.Skills?.FirstOrDefault(s => s.Name.Equals(dto.Name, StringComparison.OrdinalIgnoreCase));
        if (existingSkill != null)
        {
            return BadRequest(new { message = $"You already have the skill '{existingSkill.Name}'" });
        }

        var newSkill = new StudentSkill
        {
            Name = dto.Name,
            Level = 1, // Start at level 1
            UserId = dto.UserId
        };

        _context.StudentSkills.Add(newSkill);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(LogPracticeSession), new { id = newSkill.Id }, newSkill);
    }
}

public record AddSkillDto(int UserId, string Name);
