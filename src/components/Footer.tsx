import { Shield, Lock, Eye } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-12 overflow-hidden border-t border-primary/20">
      {/* Background */}
      <div className="absolute inset-0 circuit-pattern opacity-5" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-lg">
              <span className="text-primary">NK</span>
              <span className="text-muted-foreground">_SEC</span>
            </span>
          </div>
          
          {/* Security indicators */}
          <div className="flex items-center gap-6 text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-primary" />
              <span>TLS 1.3 Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-secondary" />
              <span>Privacy First</span>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="text-xs font-mono text-muted-foreground">
            <span className="text-primary">&copy;</span> {new Date().getFullYear()} Nikhil Kumar. All rights reserved.
          </div>
        </div>
        
        {/* Bottom decoration */}
        <div className="mt-8 pt-8 border-t border-primary/10">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground/50">
            <span className="w-2 h-2 bg-primary/30 rounded-full" />
            <span>Protecting digital assets since 2010</span>
            <span className="w-2 h-2 bg-secondary/30 rounded-full" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
