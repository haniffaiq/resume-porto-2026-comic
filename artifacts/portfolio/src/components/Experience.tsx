import { Section, NeoCard, Badge } from "./ui/neobrutalism";

export function Experience() {
  const experiences = [
    {
      role: "Senior Backend Engineer",
      company: "DataStream Inc",
      companyColor: "bg-primary",
      period: "2022 - Present",
      achievements: [
        "Architected and implemented a high-throughput event processing pipeline handling 50k+ events/sec using Go and Kafka.",
        "Reduced cloud infrastructure costs by 35% through optimizing Kubernetes node autoscaling and moving to Spot instances.",
        "Led a team of 4 engineers in migrating monolithic legacy REST APIs to domain-driven microservices."
      ]
    },
    {
      role: "Backend Developer",
      company: "CloudSoft",
      companyColor: "bg-secondary",
      period: "2020 - 2022",
      achievements: [
        "Built core features for a multi-tenant SaaS platform using Python, FastAPI, and PostgreSQL.",
        "Implemented robust CI/CD pipelines with GitHub Actions, reducing deployment time from 45 mins to 8 mins.",
        "Integrated Elasticsearch for advanced full-text search capabilities across millions of records."
      ]
    },
    {
      role: "Junior Developer",
      company: "StartupLab",
      companyColor: "bg-accent",
      period: "2018 - 2020",
      achievements: [
        "Developed and maintained full-stack web applications using React and Node.js.",
        "Collaborated with product designers to implement responsive, accessible user interfaces.",
        "Created comprehensive unit and integration tests, increasing code coverage to 85%."
      ]
    }
  ];

  return (
    <Section id="experience">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-12">Experience</h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col gap-8">
            {experiences.map((exp, index) => (
              <NeoCard key={index} className="p-6 md:p-8 bg-white relative">
                {/* Decorative connection line for timeline effect, only shown on desktop and not for the last item */}
                {index !== experiences.length - 1 && (
                  <div className="hidden md:block absolute left-8 top-full w-1 h-8 bg-border -z-10"></div>
                )}
                
                <div className="flex flex-col md:flex-row md:items-start justify-between mb-6 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold font-heading mb-2">{exp.role}</h3>
                    <Badge color={exp.companyColor} className="border-2 border-border text-foreground">
                      {exp.company}
                    </Badge>
                  </div>
                  <div className="font-bold border-2 border-border px-3 py-1 rounded bg-background inline-block self-start">
                    {exp.period}
                  </div>
                </div>
                
                <ul className="list-none space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-primary mt-1">✦</span>
                      <span className="text-foreground/80">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </NeoCard>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
