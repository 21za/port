import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            I'm a passionate video editor with 5 years of professional experience in the industry. 
            I specialize in creating engaging content for both short-form and long-form video projects, 
            with expertise in industry-leading software.
          </p>
          <p>
            Currently, I'm a student at Private University of Marrakech, continuously expanding my 
            creative skills and staying updated with the latest trends in video production and editing.
          </p>
          <p>
            My approach combines technical precision with creative storytelling to deliver videos that 
            resonate with audiences and achieve client objectives.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
