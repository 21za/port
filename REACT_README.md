# Zakaria Najih - Video Editor Portfolio (React Version)

Welcome to your professional video editing portfolio built with React! This is a modern, component-based portfolio application.

## 📋 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000` in your browser.

3. **Build for production:**
   ```bash
   npm run build
   ```
   Creates an optimized production build in the `build/` folder.

## 📁 Project Structure

```
port/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Navigation.js        # Navigation component
│   │   ├── Hero.js             # Hero/intro section
│   │   ├── About.js            # About section
│   │   ├── Portfolio.js        # Portfolio grid
│   │   ├── Skills.js           # Skills section
│   │   ├── Contact.js          # Contact form & info
│   │   └── Footer.js           # Footer
│   ├── styles/
│   │   ├── index.css           # Global styles
│   │   ├── Navigation.css      # Navigation styles
│   │   ├── Hero.css            # Hero styles
│   │   ├── About.css           # About styles
│   │   ├── Portfolio.css       # Portfolio styles
│   │   ├── Skills.css          # Skills styles
│   │   ├── Contact.css         # Contact styles
│   │   └── Footer.css          # Footer styles
│   ├── App.js                  # Main app component
│   └── index.js                # React entry point
├── package.json                # Dependencies & scripts
├── .gitignore                  # Git ignore file
└── README.md                   # Documentation (original)
```

## 🎨 Customization Guide

### 1. **Update Personal Information**

**Navigation & Hero:**
- Edit [src/components/Hero.js](src/components/Hero.js#L10) to change your name and tagline

**About Section:**
- Edit [src/components/About.js](src/components/About.js#L15) to update your bio and experience

**Contact Section:**
- Edit [src/components/Contact.js](src/components/Contact.js#L49) to add your actual email
- Update phone number in the same file
- Update social media links

### 2. **Portfolio Projects**

Edit [src/components/Portfolio.js](src/components/Portfolio.js#L7) and modify the `portfolioItems` array:

```javascript
const portfolioItems = [
  {
    id: 1,
    title: 'Your Project Title',
    type: 'Project Category',
    description: 'Project description',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  // Add more projects...
];
```

To use actual images instead of gradients:
```javascript
// In Portfolio.js, change the portfolio-image style
<div className="portfolio-image" style={{ backgroundImage: 'url(path/to/image.jpg)', backgroundSize: 'cover' }}>
```

### 3. **Skills**

Edit [src/components/Skills.js](src/components/Skills.js#L4) to add or modify skill categories:

```javascript
const skillCategories = [
  {
    id: 1,
    title: 'Your Skill Category',
    skills: ['Skill 1', 'Skill 2', 'Skill 3'],
  },
  // Add more categories...
];
```

### 4. **Change Color Theme**

The main color theme is used throughout the CSS files. To change it, search for these colors and replace them:

**Primary Gradient (Purple):**
```css
linear-gradient(135deg, #667eea 0%, #764ba2 100%)
```

Replace with alternative gradients:
- **Ocean Blue:** `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`
- **Sunset:** `linear-gradient(135deg, #fa709a 0%, #fee140 100%)`
- **Forest:** `linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)`

### 5. **Add Portfolio Images**

1. Create an `src/assets/portfolio/` folder
2. Add your project thumbnail images
3. In [src/components/Portfolio.js](src/components/Portfolio.js), update the gradient with image URL:

```javascript
<div className="portfolio-image" style={{ backgroundImage: `url(/assets/portfolio/project1.jpg)`, backgroundSize: 'cover' }}>
```

## 🚀 Advanced Features

### Contact Form Integration

Currently, the contact form logs to console. To make it functional:

#### Option 1: Formspree (Recommended)
1. Go to [formspree.io](https://formspree.io)
2. Create an account and project
3. In [src/components/Contact.js](src/components/Contact.js#L22), update:

```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
  .then(response => {
    if (response.ok) {
      alert('Thank you! Your message has been sent.');
      setFormData({ name: '', email: '', message: '' });
    }
  })
  .catch(error => console.error('Error:', error));
};
```

#### Option 2: EmailJS
1. Install EmailJS: `npm install @emailjs/browser`
2. Get your Service ID from [emailjs.com](https://www.emailjs.com)
3. Update the form submission logic

### Add Testimonials Section

Create a new file `src/components/Testimonials.js`:

```javascript
import React from 'react';
import '../styles/Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Client Name',
      role: 'Company',
      text: 'Testimonial text here...',
      avatar: 'avatar-url'
    },
    // Add more testimonials...
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>Client Testimonials</h2>
        {/* Render testimonials */}
      </div>
    </section>
  );
};

export default Testimonials;
```

Then import it in [src/App.js](src/App.js#L1).

## 📦 Deployment Options

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "homepage": "https://yourusername.github.io/port",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
3. Run: `npm run deploy`

### Netlify
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Run: `netlify deploy --prod --dir=build`
   
Or connect your GitHub repo directly to Netlify.

### Vercel
1. Install Vercel CLI: `npm install -g vercel`
2. Run: `vercel`

### Traditional Hosting
1. Run: `npm run build`
2. Upload the `build/` folder to your hosting provider via FTP

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

## 📱 Features

✅ Fully Responsive Design  
✅ Component-Based Architecture  
✅ Smooth Scroll Navigation  
✅ Contact Form (Ready for integration)  
✅ Professional Typography  
✅ Animated Elements  
✅ Fast Performance  
✅ SEO Ready  
✅ Easy to Customize  
✅ Modern Color Scheme  

## 🆘 Troubleshooting

**Port 3000 already in use?**
```bash
# Use a different port
PORT=3001 npm start
```

**Module not found errors?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

**Build fails?**
- Check that all imports are correct
- Ensure all component files are in `src/components/`
- Verify CSS file paths

## 📝 Tips for Success

1. Keep portfolio items updated with your latest work
2. Use high-quality thumbnail images (compressed)
3. Update contact information regularly
4. Test on mobile devices frequently
5. Keep social media links current
6. Monitor console for any warnings
7. Use React Developer Tools browser extension

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Create React App](https://create-react-app.dev)
- [CSS-in-JS Solutions](https://styled-components.com) (for future enhancement)

---

**Last Updated**: May 2026  
**Portfolio Owner**: Zakaria Najih  
**Built with**: React 18, HTML5, CSS3
