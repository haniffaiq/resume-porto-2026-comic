import { ArrowUpRight, Mail } from "lucide-react";
import { Badge, NeoButton } from "./ui/neobrutalism";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="min-h-[100dvh] pt-28 pb-20 flex items-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-40 right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge color="bg-primary" className="mb-6 border-2 border-border">
              ✦ Available for Projects
            </Badge>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.1]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hi, I'm Alex Johnson.
          </motion.h1>

          <motion.h2 
            className="text-2xl md:text-4xl font-bold text-foreground/80 mb-8 font-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Fullstack Developer <span className="text-primary">|</span> Backend Engineer <span className="text-secondary">|</span> DevOps Engineer
          </motion.h2>

          <motion.p 
            className="text-lg md:text-xl text-foreground/70 max-w-2xl mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            I build robust, scalable systems that power modern web applications. From designing resilient backend architectures to deploying frictionless cloud infrastructure — I turn complex problems into reliable solutions.
          </motion.p>

          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a href="#projects">
              <NeoButton variant="primary" className="flex items-center gap-2">
                View Projects <ArrowUpRight size={20} />
              </NeoButton>
            </a>
            <a href="#contact">
              <NeoButton variant="white" className="flex items-center gap-2">
                Contact Me <Mail size={20} />
              </NeoButton>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
