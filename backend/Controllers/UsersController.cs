using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly AppDbContext _context;

    public UsersController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("latest")]
    public async Task<ActionResult<object>> GetLatestUser()
    {
        var user = await _context.Users
            .Include(u => u.Skills)
            .Include(u => u.Deadlines)
            .OrderByDescending(u => u.Id)
            .FirstOrDefaultAsync();

        if (user == null) return NotFound();
        return ToDto(user);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<object>> GetUser(int id)
    {
        var user = await _context.Users
            .Include(u => u.Skills)
            .Include(u => u.Deadlines)
            .FirstOrDefaultAsync(u => u.Id == id);

        if (user == null) return NotFound();
        return ToDto(user);
    }

    [HttpPost]
    public async Task<ActionResult<User>> PostUser(User user)
    {
        _context.Users.Add(user);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetUser), new { id = user.Id }, user);
    }

    // PATCH /api/users/{id}
    [HttpPatch("{id}")]
    public async Task<IActionResult> PatchUser(int id, [FromBody] UpdateProfileDto dto)
    {
        var user = await _context.Users.FindAsync(id);
        if (user == null) return NotFound();

        if (!string.IsNullOrWhiteSpace(dto.Name)) user.Name = dto.Name;
        if (!string.IsNullOrWhiteSpace(dto.Email)) user.Email = dto.Email;
        if (!string.IsNullOrWhiteSpace(dto.Year)) user.Year = dto.Year;
        if (!string.IsNullOrWhiteSpace(dto.Branch)) user.Branch = dto.Branch;
        if (!string.IsNullOrWhiteSpace(dto.College)) user.College = dto.College;
        if (!string.IsNullOrWhiteSpace(dto.CareerGoal)) user.CareerGoal = dto.CareerGoal;
        if (dto.Bio != null) user.Bio = dto.Bio;

        await _context.SaveChangesAsync();
        return Ok(ToDto(user));
    }

    private static object ToDto(User u) => new
    {
        u.Id, u.Name, u.Email, u.Year, u.Branch, u.College, u.CareerGoal, u.Bio,
        Skills = u.Skills?.Select(s => new { s.Id, s.Name, s.Level }),
        Deadlines = u.Deadlines?.Select(d => new { d.Id, d.Title, d.DueDate, d.IsCompleted })
    };
}

public record UpdateProfileDto(
    string? Name,
    string? Email,
    string? Year,
    string? Branch,
    string? College,
    string? CareerGoal,
    string? Bio
);
