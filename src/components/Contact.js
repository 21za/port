import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can integrate with a backend service here (Formspree, SendGrid, etc.)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        <p className="contact-intro">I'm open to new projects and collaborations. Feel free to reach out!</p>

        <div className="contact-info">
          <div className="contact-item">
            <h3>Email</h3>
            <p>
              <a href="mailto:your.email@example.com">your.email@example.com</a>
            </p>
          </div>

          <div className="contact-item">
            <h3>Phone</h3>
            <p>
              <a href="tel:+212XXXXXXXXX">+212 XXXXXXXXX</a>
            </p>
          </div>

          <div className="contact-item">
            <h3>Location</h3>
            <p>Marrakech, Morocco</p>
          </div>
        </div>

        <div className="contact-form">
          <h3>Send me a message</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>

        <div className="social-links">
          <a href="#" className="social-link">Instagram</a>
          <a href="https://www.youtube.com/@7ZAKAR1A" target="_blank" rel="noopener noreferrer" className="social-link">YouTube</a>
          <a href="https://www.linkedin.com/in/najih-zakaria-226751292/" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
          <a href="#" className="social-link">TikTok</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
