import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'SIEM Enhancement - Singapore Bank',
    description: 'Enterprise-grade Splunk cluster deployment for SOC operations with high-volume data processing capabilities.',
    details: [
      'Splunk 9.2 cluster handling 700GB–1TB daily indexing',
      '2 Search Heads, 7 Indexers, 75+ forwarders',
      'Integrated 300+ applications & enterprise devices',
      '50 simultaneous user capacity',
      'Real-time alerting and monitoring'
    ],
    icon: 'server' as const,
  },
  {
    title: 'CrowdStrike Falcon EDR - Thailand Bank',
    description: 'Comprehensive endpoint protection deployment with customized policies for diverse banking systems.',
    details: [
      '200+ endpoints integrated with CrowdStrike Falcon',
      'Custom policies for voice, digital platforms, banking systems',
      'Cloud-based deployment architecture',
      'Automated threat detection and response',
      'Real-time endpoint monitoring'
    ],
    icon: 'shield' as const,
  },
  {
    title: 'XSOAR Automation - Singapore Bank',
    description: 'Advanced security orchestration platform enabling automated incident response and threat intelligence.',
    details: [
      'XSOAR 8.5 deployed on-premises',
      'Integrated with SIEM, EDR, OSINT, APIs',
      '20+ playbooks for various incident types',
      'Phishing, Malware, Zero-Day response automation',
      'Threat Intelligence & Cloud IR workflows'
    ],
    icon: 'settings' as const,
  },
  {
    title: 'CyberArk PAM - Indonesia Bank',
    description: 'Complete privileged access management solution with full DR capabilities and enterprise integration.',
    details: [
      'Main site and DR site deployment',
      'Digital Vault, PVWA, CPM, PSM, PTA components',
      'Integrated 500+ enterprise systems',
      'Centralized Identity & Access Management',
      'AD and enterprise application integration'
    ],
    icon: 'lock' as const,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 matrix-bg" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 border border-primary/30 rounded-full text-xs font-mono text-primary/70">
            <span className="text-primary">05.</span>
            <span>OPERATIONS_LOG</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
            Featured Projects
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Click on each card to view technical specifications and implementation details.
          </p>
        </div>
        
        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="opacity-0 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
