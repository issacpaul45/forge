namespace backend.Models;

public class User
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Year { get; set; } = string.Empty;
    public string Branch { get; set; } = string.Empty;
    public string College { get; set; } = "PES University, Bangalore";
    public string CareerGoal { get; set; } = string.Empty;
    public string Bio { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    
    // Navigation properties
    public List<StudentSkill> Skills { get; set; } = new();
    public List<Deadline> Deadlines { get; set; } = new();
}
