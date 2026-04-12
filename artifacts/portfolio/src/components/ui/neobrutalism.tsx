import React from "react";
import { motion } from "framer-motion";

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function Badge({ children, color = "bg-primary", className = "" }: { children: React.ReactNode, color?: string, className?: string }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold neo-border neo-shadow-sm ${color} ${className}`}>
      {children}
    </span>
  );
}

export function NeoCard({ children, className = "", hover = false }: { children: React.ReactNode, className?: string, hover?: boolean }) {
  return (
    <div className={`bg-card rounded-xl neo-border ${hover ? 'neo-shadow-hover neo-shadow' : 'neo-shadow'} ${className}`}>
      {children}
    </div>
  );
}

export function NeoButton({ children, variant = "primary", className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "accent" | "white" }) {
  const bgColors = {
    primary: "bg-primary text-foreground",
    secondary: "bg-secondary text-foreground",
    accent: "bg-accent text-foreground",
    white: "bg-white text-foreground"
  };

  return (
    <button 
      className={`px-6 py-3 rounded-lg font-heading font-bold neo-border neo-shadow neo-button-hover ${bgColors[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
