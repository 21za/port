import React from 'react';
import '../styles/Portfolio.css';

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 1,
      title: 'Project Title',
      type: 'Short Form / TikTok & Instagram Reels',
      description: 'Fast-paced, trending-focused content with dynamic transitions and effects',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      id: 2,
      title: 'Project Title',
      type: 'Long Form / YouTube',
      description: 'Comprehensive storytelling with color grading, sound design, and professional transitions',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      id: 3,
      title: 'Project Title',
      type: 'Commercial / Brand Video',
      description: 'Professional corporate video with animation and motion graphics',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      id: 4,
      title: 'Project Title',
      type: 'Music Video',
      description: 'Creative music video production with synchronization and visual effects',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
    {
      id: 5,
      title: 'Project Title',
      type: 'Podcast Trailer',
      description: 'Engaging podcast intro with animations and professional audio mixing',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    },
    {
      id: 6,
      title: 'Project Title',
      type: 'Event Highlight Reel',
      description: 'Dynamic event coverage with color correction and cinematic effects',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    },
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2>My Portfolio</h2>
        <div className="portfolio-grid">
          {portfolioItems.map((item) => (
            <div key={item.id} className="portfolio-item">
              <div className="portfolio-image" style={{ background: item.gradient }}>
                <div className="play-icon">▶</div>
              </div>
              <h3>{item.title}</h3>
              <p className="project-type">{item.type}</p>
              <p className="project-description">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
