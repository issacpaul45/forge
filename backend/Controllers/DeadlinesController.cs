using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DeadlinesController : ControllerBase
{
    private readonly AppDbContext _context;

    public DeadlinesController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<ActionResult<Deadline>> CreateDeadline(Deadline deadline)
    {
        // Assign to the latest user if no userId provided
        if (deadline.UserId == 0)
        {
            var latestUser = await _context.Users.OrderByDescending(u => u.Id).FirstOrDefaultAsync();
            if (latestUser != null) deadline.UserId = latestUser.Id;
        }

        _context.Deadlines.Add(deadline);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(CreateDeadline), new { id = deadline.Id }, deadline);
    }

    [HttpPatch("{id}/complete")]
    public async Task<IActionResult> MarkComplete(int id)
    {
        var deadline = await _context.Deadlines.FindAsync(id);
        if (deadline == null) return NotFound();

        deadline.IsCompleted = true;
        await _context.SaveChangesAsync();

        return Ok(deadline);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteDeadline(int id)
    {
        var deadline = await _context.Deadlines.FindAsync(id);
        if (deadline == null) return NotFound();

        _context.Deadlines.Remove(deadline);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
