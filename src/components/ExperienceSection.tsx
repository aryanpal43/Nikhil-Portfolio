import TimelineItem from './TimelineItem';

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-background to-card/30" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 border border-secondary/30 rounded-full text-xs font-mono text-secondary/70">
            <span className="text-secondary">04.</span>
            <span>CAREER_TIMELINE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
            <span className="cyber-text-blue">Professional Experience</span>
          </h2>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          <TimelineItem
            title="Consultant"
            company="PersolKelly"
            location="Singapore"
            duration="Apr 2019 – Present"
          >
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>End-to-end design & deployment of Splunk SIEM for large banking SOC</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>Administrator & architect for CrowdStrike Falcon EDR</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>XSOAR integration, playbook automation, dashboards & incident response</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>Threat hunting dashboards and policy design</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>CyberArk PAM deployment & IAM integrations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>Training SOC teams on SIEM, EDR, SOAR best practices</span>
              </li>
            </ul>
          </TimelineItem>

          <TimelineItem
            title="Senior Engineer"
            company="Middle East Telecommunications"
            location="Kuwait"
            duration="Aug 2013 – Apr 2019"
          >
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-0.5">▹</span>
                <span>Product security consulting, audit, and hardening</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-0.5">▹</span>
                <span>Voice infrastructure integration with NOC & monitoring systems</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-0.5">▹</span>
                <span>Vulnerability management & patching</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-0.5">▹</span>
                <span>Leading large-scale communication infrastructure projects</span>
              </li>
            </ul>
          </TimelineItem>

          <TimelineItem
            title="Senior Engineer"
            company="Mara-ISON Technologies"
            location="Ghana"
            duration="Oct 2011 – Apr 2013"
          >
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>Delivered Avaya Telecom infrastructure across 17 African countries</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>Customer technical team training</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">▹</span>
                <span>Experience with CIC, IR, IC and ININ systems</span>
              </li>
            </ul>
          </TimelineItem>

          <TimelineItem
            title="Project Engineer"
            company="Real Soft Inc."
            location="Bangalore"
            duration="Sep 2010 – Oct 2011"
            isLast
          >
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-secondary mt-0.5">▹</span>
                <span>Operation & maintenance of large telecom contact center voice infrastructure</span>
              </li>
            </ul>
          </TimelineItem>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
