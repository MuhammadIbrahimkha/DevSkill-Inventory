namespace SkillInventory.API.Models;

public class Skill
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = "Frontend"; // Frontend, Backend, Database
    public int Proficiency { get; set; } // 1 to 100
}