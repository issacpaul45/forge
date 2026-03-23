using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SeedController : ControllerBase
{
    private readonly AppDbContext _context;

    public SeedController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> SeedData()
    {
        // Wipe all existing data
        _context.Deadlines.RemoveRange(_context.Deadlines);
        _context.StudentSkills.RemoveRange(_context.StudentSkills);
        _context.Users.RemoveRange(_context.Users);
        _context.Opportunities.RemoveRange(_context.Opportunities);
        await _context.SaveChangesAsync();

        // ─── USER 1: Issac Paul (default login) ───
        var user1 = new User
        {
            Name = "Issac Paul",
            Email = "issac@example.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("password123"),
            Year = "3rd",
            Branch = "Computer Science & Engineering",
            College = "PES University, Bangalore",
            CareerGoal = "Software Engineer at a top-tier product company",
            Bio = "Aspiring full-stack developer passionate about building scalable systems and beautiful UIs. Looking for summer 2026 internships.",
            Skills = new List<StudentSkill>
            {
                new StudentSkill { Name = "Next.js",         Level = 4 },
                new StudentSkill { Name = "React",           Level = 5 },
                new StudentSkill { Name = "C#",              Level = 3 },
                new StudentSkill { Name = "TypeScript",      Level = 4 },
                new StudentSkill { Name = "TailwindCSS",     Level = 5 },
                new StudentSkill { Name = "System Design",   Level = 2 },
                new StudentSkill { Name = "Node.js",         Level = 3 },
                new StudentSkill { Name = "SQL & Databases", Level = 3 }
            },
            Deadlines = new List<Deadline>
            {
                new Deadline { Title = "Google STEP Internship",           DueDate = DateTime.UtcNow.AddDays(1),  IsCompleted = false },
                new Deadline { Title = "SIH 2026 Ideation Phase",          DueDate = DateTime.UtcNow.AddDays(3),  IsCompleted = false },
                new Deadline { Title = "GHC Scholarship Application",      DueDate = DateTime.UtcNow.AddDays(5),  IsCompleted = false },
                new Deadline { Title = "Microsoft SWE Intern (Bangalore)", DueDate = DateTime.UtcNow.AddDays(14), IsCompleted = false },
                new Deadline { Title = "Codeforces Round Registration",    DueDate = DateTime.UtcNow.AddDays(2),  IsCompleted = false }
            }
        };

        // ─── USER 2: Priya Nair ───
        var user2 = new User
        {
            Name = "Priya Nair",
            Email = "priya@example.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("password123"),
            Year = "2nd",
            Branch = "Electronics & Communication Engineering",
            College = "NIT Trichy",
            CareerGoal = "Machine Learning Engineer",
            Bio = "Curious about the intersection of AI and embedded systems. Exploring NLP and computer vision projects.",
            Skills = new List<StudentSkill>
            {
                new StudentSkill { Name = "Python",          Level = 5 },
                new StudentSkill { Name = "TensorFlow",      Level = 3 },
                new StudentSkill { Name = "Data Analysis",   Level = 4 },
                new StudentSkill { Name = "C++",             Level = 3 },
                new StudentSkill { Name = "Machine Learning",Level = 3 },
                new StudentSkill { Name = "NumPy/Pandas",    Level = 4 }
            },
            Deadlines = new List<Deadline>
            {
                new Deadline { Title = "Amazon ML Summer School",        DueDate = DateTime.UtcNow.AddDays(7),  IsCompleted = false },
                new Deadline { Title = "Google Summer of Code Deadline", DueDate = DateTime.UtcNow.AddDays(12), IsCompleted = false },
                new Deadline { Title = "KVPY Fellowship Form",           DueDate = DateTime.UtcNow.AddDays(20), IsCompleted = false }
            }
        };

        // ─── USER 3: Arjun Mehta ───
        var user3 = new User
        {
            Name = "Arjun Mehta",
            Email = "arjun@example.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("password123"),
            Year = "4th",
            Branch = "Information Science",
            College = "BITS Pilani",
            CareerGoal = "Quantitative Analyst / Finance Tech",
            Bio = "Final year student targeting quant finance roles. Competitive programmer with interests in algo trading.",
            Skills = new List<StudentSkill>
            {
                new StudentSkill { Name = "C++",                     Level = 5 },
                new StudentSkill { Name = "Data Structures & Algo",  Level = 5 },
                new StudentSkill { Name = "Python",                  Level = 4 },
                new StudentSkill { Name = "Statistics",              Level = 4 },
                new StudentSkill { Name = "Linear Algebra",          Level = 3 },
                new StudentSkill { Name = "System Design",           Level = 4 }
            },
            Deadlines = new List<Deadline>
            {
                new Deadline { Title = "Jane Street Internship OA",  DueDate = DateTime.UtcNow.AddDays(4),  IsCompleted = false },
                new Deadline { Title = "Goldman Sachs HireVue",      DueDate = DateTime.UtcNow.AddDays(6),  IsCompleted = false },
                new Deadline { Title = "ICPC Regionals Registration",DueDate = DateTime.UtcNow.AddDays(8),  IsCompleted = false },
                new Deadline { Title = "Optiver Campus Application",  DueDate = DateTime.UtcNow.AddDays(18), IsCompleted = false }
            }
        };

        _context.Users.AddRange(user1, user2, user3);

        // ─── 12 RICH OPPORTUNITIES ───
        var opportunities = new List<Opportunity>
        {
            // INTERNSHIPS
            new Opportunity {
                Title       = "Google STEP Internship 2026",
                Type        = "Internship",
                Description = "Google's Student Training in Engineering Program is designed for 2nd year undergraduate students. You'll work on real engineering projects alongside Google engineers, attend professional development sessions, and get mentorship from Googlers across the globe. Preferred skills: C++, Java, Python, DSA.",
                Link        = "https://careers.google.com/programs/step/",
                DeadlineDate = DateTime.UtcNow.AddDays(1)
            },
            new Opportunity {
                Title       = "Microsoft SWE Intern – Bangalore",
                Type        = "Internship",
                Description = "Microsoft's summer internship for pre-final year students. You'll be working on Azure cloud infrastructure, .NET services, or Microsoft 365 depending on team allocation. 10-week paid internship with a Pre-Placement Offer opportunity.",
                Link        = "https://careers.microsoft.com/students/",
                DeadlineDate = DateTime.UtcNow.AddDays(14)
            },
            new Opportunity {
                Title       = "Flipkart Grid 6.0 — Software Track",
                Type        = "Internship",
                Description = "Flipkart's flagship campus hiring program. Compete in a national engineering challenge covering system design, product thinking, and coding. Top performers receive internship & PPO offers from Flipkart Engineering teams.",
                Link        = "https://unstop.com/competitions/flipkart-grid",
                DeadlineDate = DateTime.UtcNow.AddDays(8)
            },
            new Opportunity {
                Title       = "Stripe Backend Engineering Intern",
                Type        = "Internship",
                Description = "Design and build distributed systems that process billions of dollars for millions of businesses worldwide. You'll work with Ruby, Go, and massively scalable infrastructure. Stripe values ownership — interns ship to production.",
                Link        = "https://stripe.com/jobs",
                DeadlineDate = DateTime.UtcNow.AddDays(22)
            },
            new Opportunity {
                Title       = "Vercel Frontend Infrastructure Intern",
                Type        = "Internship",
                Description = "Join the Vercel core team contributing to Next.js — the React framework used by millions of developers. You'll build highly optimized UI components, improve build tools, and work on Developer Experience. Strong Next.js and TypeScript skills required.",
                Link        = "https://vercel.com/careers",
                DeadlineDate = DateTime.UtcNow.AddDays(18)
            },

            // HACKATHONS
            new Opportunity {
                Title       = "Smart India Hackathon 2026",
                Type        = "Hackathon",
                Description = "The world's biggest open innovation model. Solve real problem statements provided by Government ministries and PSUs. Teams of 6, 36-hour hackathon finale. Domains: Agriculture, Health, Transport, Smart Cities, Cybersecurity. Prize: ₹1,00,000.",
                Link        = "https://sih.gov.in",
                DeadlineDate = DateTime.UtcNow.AddDays(10)
            },
            new Opportunity {
                Title       = "HackMIT 2026",
                Type        = "Hackathon",
                Description = "MIT's premier annual hackathon held in Cambridge, MA. 24 hours to build anything from scratch. Known for attracting top global talent, strong sponsor presence (Spotify, Dropbox, Goldman Sachs). Travel stipends available for international students.",
                Link        = "https://hackmit.org",
                DeadlineDate = DateTime.UtcNow.AddDays(35)
            },
            new Opportunity {
                Title       = "Devfolio Build On Ethereum India",
                Type        = "Hackathon",
                Description = "India's largest Web3 hackathon series. Build dApps, DeFi protocols, NFT platforms, or blockchain tooling. Prizes exceeding $50,000 in crypto + bounties from Polygon, Ethereum Foundation, and Alchemy. Open to all college students.",
                Link        = "https://devfolio.co",
                DeadlineDate = DateTime.UtcNow.AddDays(20)
            },

            // SCHOLARSHIPS
            new Opportunity {
                Title       = "Google Generation Scholarship",
                Type        = "Scholarship",
                Description = "Provides $10,000 financial support to undergraduate students demonstrating passion for technology, leadership, and academic excellence. Includes an invitation to the annual Google Scholar's Retreat at Google HQ. Deadline in April.",
                Link        = "https://buildyourfuture.withgoogle.com/scholarships",
                DeadlineDate = DateTime.UtcNow.AddDays(45)
            },
            new Opportunity {
                Title       = "Goldman Sachs Global Engineering Scholarship",
                Type        = "Scholarship",
                Description = "Full scholarship for undergraduate computer science students. Covers tuition, provides mentorship with Goldman Sachs engineers, and offers summer analyst positions upon selection. Focus on quantitative and software engineering skills.",
                Link        = "https://www.goldmansachs.com/careers/students/programs/",
                DeadlineDate = DateTime.UtcNow.AddDays(30)
            },

            // COMPETITIONS
            new Opportunity {
                Title       = "Codeforces Global Round — Division 1+2",
                Type        = "Competition",
                Description = "A rated competitive programming round on Codeforces, open to all rated users globally. 2.5 hour contest with 7 problems spanning greedy algorithms, dynamic programming, graphs, and combinatorics. Top performers gain significant rating boosts.",
                Link        = "https://codeforces.com/contests",
                DeadlineDate = DateTime.UtcNow.AddDays(5)
            },
            new Opportunity {
                Title       = "ICPC Asia Regionals 2026 — Amritapuri",
                Type        = "Competition",
                Description = "The prestigious International Collegiate Programming Contest. India's most competitive algorithmic programming event. Teams of 3, 5 hours to solve 12 problems. Qualifier for ICPC World Finals. Requires institutional registration.",
                Link        = "https://icpc.global",
                DeadlineDate = DateTime.UtcNow.AddDays(28)
            }
        };

        _context.Opportunities.AddRange(opportunities);
        await _context.SaveChangesAsync();

        return Ok(new {
            message = "Database seeded successfully.",
            users = 3,
            opportunities = 12,
            credentials = new[] {
                new { email = "issac@example.com", password = "password123" },
                new { email = "priya@example.com", password = "password123" },
                new { email = "arjun@example.com", password = "password123" }
            }
        });
    }
}
