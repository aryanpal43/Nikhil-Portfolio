import { ReactNode } from 'react';

interface TimelineItemProps {
  title: string;
  company: string;
  location: string;
  duration: string;
  children: ReactNode;
  isLast?: boolean;
}

const TimelineItem = ({ title, company, location, duration, children, isLast }: TimelineItemProps) => {
  return (
    <div className="relative pl-8 pb-10 group">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[11px] top-6 w-px h-full bg-gradient-to-b from-primary via-primary/50 to-transparent" />
      )}
      
      {/* Timeline node */}
      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 border-primary bg-background flex items-center justify-center group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.5)] transition-shadow duration-300">
        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
      </div>
      
      {/* Content */}
      <div className="cyber-card p-5 ml-4 group-hover:border-primary/40 transition-colors duration-300">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-primary">{title}</h3>
            <p className="text-muted-foreground text-sm">{company}, {location}</p>
          </div>
          <span className="text-xs font-mono px-3 py-1 bg-secondary/20 text-secondary rounded border border-secondary/30 whitespace-nowrap">
            {duration}
          </span>
        </div>
        
        {/* Description */}
        <div className="text-sm text-muted-foreground space-y-2">
          {children}
        </div>
      </div>
    </div>
  );
};

export default TimelineItem;
