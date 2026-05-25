import { motion } from 'framer-motion';

export function LoadingOrbs({ size = 'md', label = 'Lädt...' }: { size?: 'sm' | 'md' | 'lg', label?: string }) {
  let circleClass = 'w-3 h-3';
  if (size === 'sm') circleClass = 'w-2 h-2';
  if (size === 'lg') circleClass = 'w-5 h-5';

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="flex items-center gap-2">
        <motion.div 
          className={`${circleClass} rounded-full bg-gbg-navy`}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
        />
        <motion.div 
          className={`${circleClass} rounded-full bg-gbg-violet`}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
        />
        <motion.div 
          className={`${circleClass} rounded-full bg-gbg-magenta`}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
        />
      </div>
      {label && (
        <div className="text-sm font-medium text-gbg-navy/70 animate-pulse">
          {label}
        </div>
      )}
    </div>
  );
}
