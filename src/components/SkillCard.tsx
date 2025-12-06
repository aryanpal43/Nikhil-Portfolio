import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SkillCardProps {
  icon: LucideIcon;
  title: string;
  className?: string;
}

const SkillCard = ({ icon: Icon, title, className }: SkillCardProps) => {
  return (
    <div className={cn(
      "group relative p-4 cyber-card hover-lift cursor-default",
      "before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-r before:from-primary/0 before:via-primary/5 before:to-primary/0",
      "before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
      className
    )}>
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/50 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/50 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/50 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/50 transition-all duration-300 group-hover:w-5 group-hover:h-5 group-hover:border-primary" />
      
      <div className="flex items-center gap-3">
        <div className="p-2 rounded bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
          <Icon size={20} />
        </div>
        <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </span>
      </div>
    </div>
  );
};

export default SkillCard;
