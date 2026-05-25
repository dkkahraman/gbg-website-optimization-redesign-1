import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Utility to merge tailwind classes */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Logo({ className }: { className?: string }) {
  const isWhite = className?.includes('text-white');
  
  return (
    <div className={cn("flex items-center", className)}>
      <img 
        src="/logo.png" 
        alt="GBG Consulting" 
        className={cn(
          "h-10 xl:h-12 w-auto object-contain", 
          isWhite ? "grayscale invert mix-blend-screen opacity-90" : "mix-blend-multiply"
        )} 
      />
    </div>
  );
}

export function OrbLine({ className, color = "bg-gbg-navy" }: { className?: string, color?: string }) {
  return (
    <div className={cn("relative w-full h-0.5 opacity-20", color, className)}>
       <div className={cn("absolute top-1/2 -translate-y-1/2 left-1/4 w-1.5 h-1.5 rounded-full opacity-100", color)} />
       <div className={cn("absolute top-1/2 -translate-y-1/2 left-1/2 w-1.5 h-1.5 rounded-full opacity-100", color)} />
       <div className={cn("absolute top-1/2 -translate-y-1/2 left-3/4 w-1.5 h-1.5 rounded-full opacity-100", color)} />
    </div>
  )
}
