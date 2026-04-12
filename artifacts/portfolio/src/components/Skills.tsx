import { Cloud } from "lucide-react";
import { Section, NeoCard } from "./ui/neobrutalism";
import { 
  SiReact, SiNextdotjs, SiTailwindcss, 
  SiGo, SiPython, SiNodedotjs, SiFastapi, 
  SiDocker, SiTerraform, SiGithubactions,
  SiGooglecloud,
  SiPostgresql, SiRedis, SiMongodb
} from "react-icons/si";

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <SiReact className="text-4xl text-[#61DAFB]" />,
      description: "Building responsive and accessible user interfaces.",
      skills: ["React", "Next.js", "Tailwind CSS", "TypeScript"]
    },
    {
      title: "Backend",
      icon: <SiGo className="text-4xl text-[#00ADD8]" />,
      description: "Designing robust APIs and microservices.",
      skills: ["Go", "Python", "Node.js", "FastAPI"]
    },
    {
      title: "DevOps",
      icon: <SiDocker className="text-4xl text-[#2496ED]" />,
      description: "Containerization and automation.",
      skills: ["Docker", "Terraform", "CI/CD", "Observability"]
    },
    {
      title: "Cloud",
      icon: <Cloud className="text-4xl w-10 h-10 text-[#FF9900]" />,
      description: "Infrastructure management and scaling.",
      skills: ["AWS", "GCP", "Kubernetes", "Serverless"]
    },
    {
      title: "Database",
      icon: <SiPostgresql className="text-4xl text-[#4169E1]" />,
      description: "Data modeling and optimization.",
      skills: ["PostgreSQL", "Redis", "MongoDB", "Elasticsearch"]
    }
  ];

  return (
    <Section id="skills">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-12">Technical Arsenal</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <NeoCard key={index} className="p-6 bg-white flex flex-col h-full" hover>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold font-heading">{category.title}</h3>
                <div className="w-12 h-12 rounded-lg bg-background border-2 border-border flex items-center justify-center neo-shadow-sm">
                  {category.icon}
                </div>
              </div>
              <p className="text-foreground/70 mb-6 flex-grow">{category.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-background border-2 border-border rounded-md text-sm font-semibold">
                    {skill}
                  </span>
                ))}
              </div>
            </NeoCard>
          ))}
        </div>
      </div>
    </Section>
  );
}
