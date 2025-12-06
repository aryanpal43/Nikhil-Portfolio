import { useState } from 'react';
import { Server, Shield, Settings, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  description: string;
  details: string[];
  icon?: 'server' | 'shield' | 'settings' | 'lock';
}

const iconMap = {
  server: Server,
  shield: Shield,
  settings: Settings,
  lock: Lock,
};

const ProjectCard = ({ title, description, details, icon = 'shield' }: ProjectCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = iconMap[icon];

  return (
    <div 
      className="relative h-64 perspective-1000 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={cn(
        "absolute inset-0 transition-all duration-500 transform-style-3d",
        isFlipped ? "rotate-y-180" : ""
      )}
      style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front */}
        <div 
          className="absolute inset-0 cyber-card p-6 flex flex-col backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          {/* Scan line effect */}
          <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute w-full h-px bg-primary/50 -top-full group-hover:top-full transition-all duration-1000 ease-linear" />
          </div>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary animate-pulse-glow">
              <Icon size={24} />
            </div>
            <h3 className="font-display text-lg font-bold gradient-text">{title}</h3>
          </div>
          
          <p className="text-muted-foreground text-sm flex-1">{description}</p>
          
          <div className="flex items-center gap-2 text-xs text-primary/70 mt-4">
            <span className="inline-block w-2 h-2 bg-primary rounded-full animate-pulse" />
            Click to view details
          </div>
        </div>
        
        {/* Back */}
        <div 
          className="absolute inset-0 cyber-card p-6 backface-hidden border-secondary/30"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <h4 className="font-display text-sm font-bold text-secondary mb-4 pb-2 border-b border-secondary/30">
            Technical Details
          </h4>
          <ul className="space-y-2 text-xs text-muted-foreground overflow-y-auto max-h-40">
            {details.map((detail, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-primary mt-1">▹</span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          
          <div className="absolute bottom-4 left-6 right-6 flex items-center gap-2 text-xs text-secondary/70">
            <span className="inline-block w-2 h-2 bg-secondary rounded-full animate-pulse" />
            Click to go back
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
