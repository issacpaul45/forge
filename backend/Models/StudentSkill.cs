using System.Text.Json.Serialization;

namespace backend.Models;

public class StudentSkill
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Level { get; set; } // e.g. 1 to 5
    
    public int UserId { get; set; }
    
    [JsonIgnore]
    public User? User { get; set; }
}
