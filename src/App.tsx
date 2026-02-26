import { useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { SplitSection } from './components/sections/SplitSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';
import './App.css';

function App() {
  useEffect(() => {
    // Smooth scroll polyfill for older browsers
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-bg-primary">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Vignette */}
      <div className="vignette" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        {/* Hero Section */}
        <HeroSection />
        
        {/* About Section - Who I Am */}
        <SplitSection
          microLabel="ABOUT ME"
          headline="Python Developer & Problem Solver"
          body="I'm a Python Developer and BCA undergraduate with a strong interest in backend development, automation, and problem-solving. Experienced in writing clean, structured code and eager to work on challenging projects that enhance technical and communication skills."
          cta="View my experience"
          imageSrc="/images/vijay-portrait.jpg"
          imageAlt="Vijay Choudhary"
          layout="left-image"
          limeBarPosition="top"
        />
        
        {/* Education Section */}
        <SplitSection
          microLabel="EDUCATION"
          headline="Academic Journey"
          body="Currently pursuing BCA at IGNOU while building practical experience in software development. My educational background has provided me with a strong foundation in computer science principles."
          imageSrc="/images/project-python-backend.jpg"
          imageAlt="Education background"
          layout="right-image"
          limeBarPosition="bottom"
          showEducation={true}
        />
        
        {/* Projects/Experience Section */}
        <ProjectsSection />
        
        {/* Skills Section */}
        <SkillsSection />
        
        {/* Philosophy Section */}
        <SplitSection
          microLabel="PHILOSOPHY"
          headline="Clean Code, Better Solutions"
          body="I believe in writing clean, efficient, and reusable code following best practices. Every line of code should serve a purpose and contribute to the overall quality of the application."
          imageSrc="/images/project-rest-api.jpg"
          imageAlt="Clean code philosophy"
          layout="left-image"
          limeBarPosition="top"
        />
        
        {/* Process Section */}
        <SplitSection
          microLabel="APPROACH"
          headline="Debug, Optimize, Deliver"
          body="My approach involves thorough debugging, code reviews, and testing to ensure smooth deployment. I collaborate effectively with teams to implement new functionalities and optimize backend logic."
          imageSrc="/images/project-mongodb.jpg"
          imageAlt="Development process"
          layout="right-image"
          limeBarPosition="bottom"
        />
        
        {/* Contact Section */}
        <ContactSection />
        
        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
