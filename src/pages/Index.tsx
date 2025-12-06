import MatrixRain from '@/components/MatrixRain';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import CertificationsSection from '@/components/CertificationsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import EducationSection from '@/components/EducationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Matrix rain background */}
      <MatrixRain />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        
        <div className="section-divider" />
        
        <AboutSection />
        
        <div className="section-divider" />
        
        <SkillsSection />
        
        <CertificationsSection />
        
        <div className="section-divider" />
        
        <ExperienceSection />
        
        <div className="section-divider" />
        
        <ProjectsSection />
        
        <EducationSection />
        
        <div className="section-divider" />
        
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
