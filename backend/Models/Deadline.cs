using System.Text.Json.Serialization;

namespace backend.Models;

public class Deadline
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public DateTime DueDate { get; set; }
    public bool IsCompleted { get; set; }
    
    public int UserId { get; set; }
    
    [JsonIgnore]
    public User? User { get; set; }
}
