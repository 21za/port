import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Zakaria Najih</h1>
        <p className="subtitle">Professional Video Editor</p>
        <p className="tagline">Creating compelling visual stories through expert editing</p>
        <button 
          className="cta-button" 
          onClick={() => scrollToSection('portfolio')}
        >
          View My Work
        </button>
      </div>
    </section>
  );
};

export default Hero;
