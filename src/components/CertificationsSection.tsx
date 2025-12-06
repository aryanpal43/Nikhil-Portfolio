import CertificationBadge from './CertificationBadge';

const certifications = [
  {
    abbreviation: 'CISM',
    title: 'Certified Information Security Manager',
  },
  {
    abbreviation: 'SPLUNK',
    title: 'Core Certified Power User',
  },
];

const CertificationsSection = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 matrix-bg opacity-30" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 border border-primary/30 rounded-full text-xs font-mono text-primary/70">
            <span className="text-primary">03.</span>
            <span>CERTIFICATIONS</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold gradient-text">
            Verified Credentials
          </h2>
        </div>
        
        {/* Certifications grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <CertificationBadge
              key={cert.abbreviation}
              abbreviation={cert.abbreviation}
              title={cert.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
