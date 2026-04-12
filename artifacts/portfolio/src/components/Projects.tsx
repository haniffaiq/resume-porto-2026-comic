import { Section, NeoCard, Badge, NeoButton } from "./ui/neobrutalism";
import { ExternalLink, Code2 } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "CloudOrch",
      description: "A distributed task orchestration system capable of processing millions of background jobs daily. Built for high availability with automatic retries and dead-letter queues.",
      tech: ["Go", "Kubernetes", "Redis", "Terraform"],
      color: "bg-primary",
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "FastAPI Gateway",
      description: "High-performance API gateway providing central authentication, rate limiting, and request routing for microservices architecture.",
      tech: ["Python", "FastAPI", "PostgreSQL", "Docker"],
      color: "bg-secondary",
      demoLink: "#",
      codeLink: "#"
    },
    {
      title: "Infra Dashboard",
      description: "Real-time infrastructure monitoring dashboard consolidating metrics from various cloud providers into a single pane of glass.",
      tech: ["React", "Node.js", "AWS CloudWatch", "WebSockets"],
      color: "bg-accent",
      demoLink: "#",
      codeLink: "#"
    }
  ];

  return (
    <Section id="projects" className="bg-white border-y-2 border-border">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-12">Featured Work</h2>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <NeoCard key={index} className="flex flex-col overflow-hidden bg-background" hover>
              {/* Fake Screenshot Area */}
              <div className={`h-48 ${project.color} border-b-2 border-border p-4 relative`}>
                <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiPjwvcGF0aD4KPC9zdmc+')]"></div>
                <div className="bg-white/90 border-2 border-border rounded-lg h-full w-full p-3 neo-shadow-sm flex flex-col gap-2 relative z-10">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive border border-border"></div>
                    <div className="w-3 h-3 rounded-full bg-primary border border-border"></div>
                    <div className="w-3 h-3 rounded-full bg-secondary border border-border"></div>
                  </div>
                  <div className="flex-1 bg-background rounded border border-border mt-2"></div>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold font-heading mb-3">{project.title}</h3>
                <p className="text-foreground/80 mb-6 flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-bold border-2 border-border px-2 py-1 rounded bg-white">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-auto">
                  <NeoButton variant="primary" className="py-2 px-0 flex justify-center items-center gap-2 text-sm">
                    <ExternalLink size={16} /> Live Demo
                  </NeoButton>
                  <NeoButton variant="white" className="py-2 px-0 flex justify-center items-center gap-2 text-sm">
                    <Code2 size={16} /> View Code
                  </NeoButton>
                </div>
              </div>
            </NeoCard>
          ))}
        </div>
      </div>
    </Section>
  );
}
