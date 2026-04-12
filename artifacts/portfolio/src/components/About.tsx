import { Section, NeoCard, Badge } from "./ui/neobrutalism";

export function About() {
  return (
    <Section id="about">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-12">About Me</h2>
        
        <NeoCard className="p-8 md:p-12 bg-white">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 font-heading">The Engineer</h3>
              <div className="space-y-4 text-lg text-foreground/80">
                <p>
                  I'm a senior engineer with over 6 years of experience building and scaling software products. I don't just write code — I build systems that solve real business problems and scale efficiently.
                </p>
                <p>
                  My expertise lies at the intersection of application development and infrastructure. I enjoy the challenge of designing API gateways, optimizing database queries, and setting up CI/CD pipelines that make deployments boring.
                </p>
              </div>
              
              <div className="mt-8">
                <h4 className="font-bold mb-4 font-heading">Core Focus Areas</h4>
                <div className="flex flex-wrap gap-3">
                  <Badge color="bg-secondary/20 border-2 border-border text-foreground">Backend Systems</Badge>
                  <Badge color="bg-primary/20 border-2 border-border text-foreground">Cloud Infrastructure</Badge>
                  <Badge color="bg-accent/20 border-2 border-border text-foreground">Automation</Badge>
                  <Badge color="bg-blue-200 border-2 border-border text-foreground">Scalable APIs</Badge>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="bg-primary p-8 rounded-xl neo-border neo-shadow-sm relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-accent rounded-full border-2 border-border" />
                <h3 className="text-2xl font-bold mb-4 font-heading text-white mix-blend-difference">Mission Statement</h3>
                <p className="text-xl font-medium leading-relaxed">
                  "To build software that respects the user's time and the developer's sanity. Excellence is found in the details of execution."
                </p>
              </div>
            </div>
          </div>
        </NeoCard>
      </div>
    </Section>
  );
}
