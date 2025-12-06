import { Mail, Phone, ChevronDown } from 'lucide-react';
import TypewriterText from './TypewriterText';
import CyberButton from './CyberButton';

const HeroSection = () => {
  const roles = [
    "SIEM Architect",
    "SOAR Specialist",
    "EDR Expert",
    "PAM Consultant",
    "Threat Hunter"
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 matrix-bg" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Animated circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      
      {/* HUD corners */}
      <div className="absolute top-20 left-8 w-32 h-32 border-t-2 border-l-2 border-primary/30 hidden lg:block" />
      <div className="absolute top-20 right-8 w-32 h-32 border-t-2 border-r-2 border-primary/30 hidden lg:block" />
      <div className="absolute bottom-20 left-8 w-32 h-32 border-b-2 border-l-2 border-primary/30 hidden lg:block" />
      <div className="absolute bottom-20 right-8 w-32 h-32 border-b-2 border-r-2 border-primary/30 hidden lg:block" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Terminal header */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-primary/30 rounded-full text-xs font-mono text-primary/70">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span>system.security.initialize()</span>
        </div>
        
        {/* Name */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight">
          <span className="block cyber-text">NIKHIL</span>
          <span className="block cyber-text-blue">KUMAR</span>
        </h1>
        
        {/* Typewriter role */}
        <div className="text-xl sm:text-2xl md:text-3xl font-display mb-8 h-10">
          <TypewriterText texts={roles} speed={80} deleteSpeed={40} pauseTime={2000} />
        </div>
        
        {/* Description */}
        <p className="text-muted-foreground max-w-2xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
          Cyber Security Consultant with <span className="text-primary font-bold">14+ years</span> of experience 
          specializing in SIEM, SOAR, EDR, and PAM solutions for enterprise-grade security operations.
        </p>
        
        {/* Contact info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a 
            href="mailto:pal.nikhilk@gmail.com" 
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
          >
            <Mail size={16} className="group-hover:animate-pulse" />
            <span className="font-mono">pal.nikhilk@gmail.com</span>
          </a>
          <span className="hidden sm:block w-px h-4 bg-primary/30" />
          <a 
            href="tel:+6586993141" 
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors group"
          >
            <Phone size={16} className="group-hover:animate-pulse" />
            <span className="font-mono">+65 86993141</span>
          </a>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <CyberButton variant="primary" size="lg" href="#contact">
            Initiate Contact
          </CyberButton>
          <CyberButton variant="outline" size="lg" href="#projects">
            View Operations
          </CyberButton>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-primary/50" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
