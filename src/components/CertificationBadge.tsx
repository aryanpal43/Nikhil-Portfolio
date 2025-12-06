import { Award } from 'lucide-react';

interface CertificationBadgeProps {
  title: string;
  abbreviation: string;
}

const CertificationBadge = ({ title, abbreviation }: CertificationBadgeProps) => {
  return (
    <div className="group relative">
      {/* Glow effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-xl opacity-30 blur-lg group-hover:opacity-60 transition-opacity duration-500" />
      
      <div className="relative flex items-center gap-4 p-5 cyber-card hover-lift bg-card/90">
        {/* Badge icon */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-md" />
          <div className="relative w-16 h-16 rounded-full border-2 border-primary flex items-center justify-center bg-background">
            <Award className="w-8 h-8 text-primary" />
          </div>
          {/* Rotating ring */}
          <div className="absolute inset-0 rounded-full border border-dashed border-primary/30 animate-rotate-slow" />
        </div>
        
        {/* Content */}
        <div>
          <h3 className="font-display font-bold text-primary text-lg tracking-wide">
            {abbreviation}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">{title}</p>
        </div>
        
        {/* Status indicator */}
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-primary/70 font-mono">VERIFIED</span>
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default CertificationBadge;
