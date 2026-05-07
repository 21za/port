import React from 'react';
import '../styles/Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      id: 1,
      title: 'Video Editing Software',
      skills: ['Adobe Premiere Pro', 'Adobe After Effects', 'CapCut'],
    },
    {
      id: 2,
      title: 'Content Types',
      skills: ['Short Form Video', 'Long Form Video', 'Commercials', 'Music Videos'],
    },
    {
      id: 3,
      title: 'Post Production',
      skills: ['Color Grading', 'Sound Design', 'Motion Graphics', 'VFX & Transitions'],
    },
    {
      id: 4,
      title: 'Platforms',
      skills: ['YouTube', 'Instagram Reels', 'TikTok', 'Facebook'],
    },
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.id} className="skill-card">
              <h3>{category.title}</h3>
              <ul>
                {category.skills.map((skill, index) => (
                  <li key={index}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
