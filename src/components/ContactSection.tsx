import { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, Terminal } from 'lucide-react';
import CyberButton from './CyberButton';
import GlowingBorder from './GlowingBorder';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message Transmitted",
      description: "Your secure message has been received. I'll respond shortly.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 matrix-bg" />
      <div className="absolute inset-0 circuit-pattern opacity-10" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-4 border border-primary/30 rounded-full text-xs font-mono text-primary/70">
            <span className="text-primary">07.</span>
            <span>ESTABLISH_CONNECTION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text">
            Get In Touch
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Ready to enhance your security posture? Let's discuss how I can help protect your organization.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <GlowingBorder>
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-primary/20">
                <Terminal className="w-5 h-5 text-primary" />
                <span className="font-mono text-sm text-primary/70">secure_channel.init()</span>
              </div>
              
              <div>
                <label className="block text-sm font-mono text-muted-foreground mb-2">
                  {"// YOUR_NAME"}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-primary/30 rounded text-foreground font-mono text-sm focus:outline-none focus:border-primary focus:shadow-[0_0_10px_hsl(var(--primary)/0.3)] transition-all"
                  placeholder="Enter your name..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-mono text-muted-foreground mb-2">
                  {"// EMAIL_ADDRESS"}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-background border border-primary/30 rounded text-foreground font-mono text-sm focus:outline-none focus:border-primary focus:shadow-[0_0_10px_hsl(var(--primary)/0.3)] transition-all"
                  placeholder="Enter your email..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-mono text-muted-foreground mb-2">
                  {"// MESSAGE_PAYLOAD"}
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-primary/30 rounded text-foreground font-mono text-sm focus:outline-none focus:border-primary focus:shadow-[0_0_10px_hsl(var(--primary)/0.3)] transition-all resize-none"
                  placeholder="Enter your message..."
                />
              </div>
              
              <CyberButton variant="primary" size="lg" className="w-full">
                <Send className="w-4 h-4" />
                Transmit Message
              </CyberButton>
            </form>
          </GlowingBorder>
          
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Direct contact */}
            <div className="cyber-card p-6 hover-lift">
              <h3 className="font-display font-bold text-lg text-primary mb-4">Direct Contact</h3>
              <div className="space-y-4">
                <a 
                  href="mailto:pal.nikhilk@gmail.com"
                  className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="p-3 rounded bg-primary/10 text-primary group-hover:shadow-[0_0_15px_hsl(var(--primary)/0.5)] transition-shadow">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-primary/70 mb-1">EMAIL</div>
                    <div className="font-mono text-sm">pal.nikhilk@gmail.com</div>
                  </div>
                </a>
                
                <a 
                  href="tel:+6586993141"
                  className="flex items-center gap-4 text-muted-foreground hover:text-secondary transition-colors group"
                >
                  <div className="p-3 rounded bg-secondary/10 text-secondary group-hover:shadow-[0_0_15px_hsl(var(--secondary)/0.5)] transition-shadow">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-secondary/70 mb-1">PHONE</div>
                    <div className="font-mono text-sm">+65 86993141</div>
                  </div>
                </a>
              </div>
            </div>
            
            {/* Social links */}
            <div className="cyber-card p-6 hover-lift">
              <h3 className="font-display font-bold text-lg text-secondary mb-4">Connect</h3>
              <div className="flex gap-4">
                <a 
                  href="#"
                  className="p-4 rounded bg-card border border-primary/30 text-muted-foreground hover:text-primary hover:border-primary hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)] transition-all"
                >
                  <Github size={24} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/palnikhil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded bg-card border border-secondary/30 text-muted-foreground hover:text-secondary hover:border-secondary hover:shadow-[0_0_20px_hsl(var(--secondary)/0.3)] transition-all"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
            
            {/* Status */}
            <div className="cyber-card p-6">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                  <div className="absolute inset-0 w-3 h-3 bg-primary rounded-full animate-ping" />
                </div>
                <span className="font-mono text-sm text-muted-foreground">
                  Available for consulting engagements
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
