import { Section, NeoCard, NeoButton } from "./ui/neobrutalism";
import { Mail, Linkedin, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";

export function Contact() {
  return (
    <Section id="contact" className="bg-primary/10 border-y-2 border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Let's Talk</h2>
            <p className="text-xl text-foreground/80">Looking for a technical lead, or just want to say hi?</p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 flex flex-col gap-4">
              <NeoCard className="p-6 bg-white flex items-center gap-4" hover>
                <div className="w-12 h-12 bg-primary rounded-lg border-2 border-border flex items-center justify-center neo-shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-heading">Email</h4>
                  <a href="mailto:alex@example.com" className="hover:underline text-foreground/80">alex@example.com</a>
                </div>
              </NeoCard>
              
              <NeoCard className="p-6 bg-white flex items-center gap-4" hover>
                <div className="w-12 h-12 bg-background rounded-lg border-2 border-border flex items-center justify-center neo-shadow-sm">
                  <SiGithub size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-heading">GitHub</h4>
                  <a href="https://github.com/alexjohnson" target="_blank" rel="noreferrer" className="hover:underline text-foreground/80">github.com/alexjohnson</a>
                </div>
              </NeoCard>
              
              <NeoCard className="p-6 bg-white flex items-center gap-4" hover>
                <div className="w-12 h-12 bg-secondary rounded-lg border-2 border-border flex items-center justify-center neo-shadow-sm">
                  <Linkedin size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-heading">LinkedIn</h4>
                  <a href="https://linkedin.com/in/alexjohnson" target="_blank" rel="noreferrer" className="hover:underline text-foreground/80">linkedin.com/in/alexjohnson</a>
                </div>
              </NeoCard>
            </div>
            
            <div className="md:col-span-3">
              <NeoCard className="p-8 bg-white">
                <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold font-heading">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="p-3 bg-background border-2 border-border rounded-lg outline-none focus:ring-2 focus:ring-primary neo-shadow-sm transition-shadow" 
                      placeholder="Jane Doe"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-bold font-heading">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="p-3 bg-background border-2 border-border rounded-lg outline-none focus:ring-2 focus:ring-primary neo-shadow-sm transition-shadow" 
                      placeholder="jane@example.com"
                    />
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="font-bold font-heading">Message</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      className="p-3 bg-background border-2 border-border rounded-lg outline-none focus:ring-2 focus:ring-primary neo-shadow-sm transition-shadow resize-none" 
                      placeholder="How can I help you?"
                    ></textarea>
                  </div>
                  
                  <NeoButton variant="primary" type="submit" className="flex justify-center items-center gap-2 w-full mt-2">
                    Send Message <Send size={20} />
                  </NeoButton>
                </form>
              </NeoCard>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
