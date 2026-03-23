namespace backend.Models;

public class Opportunity
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    // Type could be Internship, Hackathon, Scholarship, Competition
    public string Type { get; set; } = string.Empty; 
    public string Description { get; set; } = string.Empty;
    public string Link { get; set; } = string.Empty;
    public DateTime DeadlineDate { get; set; }
}
