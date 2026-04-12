import { Linkedin } from "lucide-react";
import { SiGithub, SiX } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-background py-12 border-t-2 border-border">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 font-heading font-bold text-xl">
          <div className="w-8 h-8 bg-primary neo-border rounded-md flex items-center justify-center text-sm">
            A
          </div>
          Johnson
        </div>
        
        <p className="font-medium">
          Built with React & ♥
        </p>
        
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 bg-white border-2 border-border rounded-full flex items-center justify-center hover:-translate-y-1 transition-transform neo-shadow-sm hover:neo-shadow">
            <SiGithub size={18} />
          </a>
          <a href="#" className="w-10 h-10 bg-white border-2 border-border rounded-full flex items-center justify-center hover:-translate-y-1 transition-transform neo-shadow-sm hover:neo-shadow">
            <Linkedin size={18} />
          </a>
          <a href="#" className="w-10 h-10 bg-white border-2 border-border rounded-full flex items-center justify-center hover:-translate-y-1 transition-transform neo-shadow-sm hover:neo-shadow">
            <SiX size={18} />
          </a>
        </div>
      </div>
      <div className="text-center mt-8 font-medium text-sm text-foreground/60">
        © 2025 Alex Johnson. All rights reserved.
      </div>
    </footer>
  );
}
