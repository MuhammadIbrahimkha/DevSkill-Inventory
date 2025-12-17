using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SkillInventory.API.Models;
using SkillInventory.Data;

[ApiController]
[Route("api/[controller]")]
public class SkillsController : ControllerBase
{
    private readonly ApiDbContext _context;
    public SkillsController(ApiDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Skill>>> GetSkills() => await _context.Skills.ToListAsync();

    [HttpPost]
    public async Task<ActionResult<Skill>> CreateSkill(Skill skill)
    {
        _context.Skills.Add(skill);
        await _context.SaveChangesAsync();
        return Ok(skill);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteSkill(int id)
    {
        var skill = await _context.Skills.FindAsync(id);
        if (skill == null) return NotFound();
        _context.Skills.Remove(skill);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}