import { Shield, Activity, Users, Target } from 'lucide-react';
import GlowingBorder from './GlowingBorder';

const stats = [
  { icon: Shield, label: 'Years Experience', value: '14+' },
  { icon: Activity, label: 'Projects Delivered', value: '50+' },
  { icon: Users, label: 'SOC Teams Trained', value: '100+' },
  { icon: Target, label: 'Threats Mitigated', value: '10K+' },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 matrix-bg opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 border border-primary/30 rounded-full text-xs font-mono text-primary/70">
            <span className="text-primary">01.</span>
            <span>ABOUT_ME</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
            System Administrator
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-6">
            <GlowingBorder>
              <div className="p-6 sm:p-8">
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A seasoned <span className="text-primary font-semibold">Cyber Security Consultant</span> with 
                  over 14 years of comprehensive experience in designing, deploying, and optimizing enterprise 
                  security solutions. My expertise spans across <span className="text-secondary font-semibold">SIEM</span>, 
                  <span className="text-secondary font-semibold"> SOAR</span>, 
                  <span className="text-secondary font-semibold"> EDR</span>, and 
                  <span className="text-secondary font-semibold"> PAM</span> technologies.
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Specialized in <span className="text-primary">Splunk Enterprise Security</span>, 
                  <span className="text-primary"> Cortex XSOAR</span>, 
                  <span className="text-primary"> CrowdStrike Falcon</span>, and 
                  <span className="text-primary"> CyberArk PAM</span>. Proven track record in threat hunting, 
                  malware analysis, playbook automation, and building comprehensive monitoring & observability strategies.
                </p>
                
                <p className="text-muted-foreground leading-relaxed">
                  Extensive experience delivering large-scale security solutions across 
                  <span className="text-secondary font-semibold"> Finance</span>, 
                  <span className="text-secondary font-semibold"> Telecom</span>, 
                  <span className="text-secondary font-semibold"> Healthcare</span>, 
                  <span className="text-secondary font-semibold"> Hospitality</span>, and 
                  <span className="text-secondary font-semibold"> Retail</span> sectors. 
                  Strong consulting background in solution design, integration, optimization, and client enablement.
                </p>
                
                {/* Roles */}
                <div className="mt-8 pt-6 border-t border-primary/20">
                  <h4 className="text-sm font-mono text-primary/70 mb-3">// ROLES PLAYED</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Consultant', 'Technical Delivery Lead', 'Subject Matter Expert'].map((role) => (
                      <span 
                        key={role}
                        className="px-4 py-2 text-sm font-mono bg-primary/10 text-primary border border-primary/30 rounded"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </GlowingBorder>
          </div>
          
          {/* Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="cyber-card p-5 text-center hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                <div className="font-display text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
