using Microsoft.EntityFrameworkCore;
using SkillInventory.API.Models;

namespace SkillInventory.Data
{
    public class ApiDbContext : DbContext
    {
        public ApiDbContext(DbContextOptions<ApiDbContext> options) : base(options) { }
        public DbSet<Skill> Skills { get; set; }
    }
}
