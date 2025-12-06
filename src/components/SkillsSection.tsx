import { 
  Shield, Database, Eye, AlertTriangle, Cpu, Settings, 
  Bug, Lock, Key, Activity, FileCheck, Globe, 
  Briefcase, Users 
} from 'lucide-react';
import SkillCard from './SkillCard';

const skills = [
  { icon: Shield, title: 'SIEM (Security Information & Event Management)' },
  { icon: Database, title: 'Splunk Enterprise Security' },
  { icon: AlertTriangle, title: 'Threat & Vulnerability Management' },
  { icon: Eye, title: 'Security Incident Management' },
  { icon: Cpu, title: 'Endpoint Detection & Response (CrowdStrike Falcon)' },
  { icon: Settings, title: 'XSOAR (Orchestration & Automation)' },
  { icon: Bug, title: 'Malware & Ransomware Analysis' },
  { icon: Key, title: 'Identity & Access Management' },
  { icon: Lock, title: 'CyberArk PAM' },
  { icon: Activity, title: 'Monitoring & Observability' },
  { icon: FileCheck, title: 'NIST, ISO 27001, Essential 8' },
  { icon: Globe, title: 'OSINT Integrations (VirusTotal, Hybrid Analysis)' },
  { icon: Briefcase, title: 'Project Planning & Technical Delivery' },
  { icon: Users, title: 'Consultant | Technical Delivery Lead | SME' },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 border border-secondary/30 rounded-full text-xs font-mono text-secondary/70">
            <span className="text-secondary">02.</span>
            <span>SKILL_MATRIX</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
            <span className="cyber-text-blue">Core Competencies</span>
          </h2>
        </div>
        
        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <div
              key={skill.title}
              className="opacity-0 fade-in-up"
              style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
            >
              <SkillCard icon={skill.icon} title={skill.title} />
            </div>
          ))}
        </div>
        
        {/* Bottom decoration */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <Shield className="w-6 h-6 text-primary/50" />
          <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
