import { GraduationCap } from 'lucide-react';
import GlowingBorder from './GlowingBorder';

const education = [
  {
    degree: 'Executive MBA (Finance)',
    institution: 'SP Jain School of Global Management',
    location: 'Singapore Campus',
  },
  {
    degree: 'B.Tech',
    institution: 'Electronics & Communication Engineering',
    location: '',
  },
];

const EducationSection = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-card/30" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 border border-secondary/30 rounded-full text-xs font-mono text-secondary/70">
            <span className="text-secondary">06.</span>
            <span>EDUCATION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            <span className="cyber-text-blue">Academic Background</span>
          </h2>
        </div>
        
        {/* Education cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <GlowingBorder key={edu.degree} glowColor={index === 0 ? 'blue' : 'green'}>
              <div className="p-6 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-secondary/10 text-secondary">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                  {edu.location && (
                    <p className="text-xs text-primary/70 font-mono mt-1">{edu.location}</p>
                  )}
                </div>
              </div>
            </GlowingBorder>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
