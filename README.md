# Zakaria Najih - Video Editor Portfolio

Welcome to your professional video editing portfolio website! This is a modern, responsive portfolio designed to showcase your video editing work.

## 📋 Quick Start

1. Open `index.html` in your web browser to view the portfolio
2. Customize the content with your own information
3. Add your portfolio projects and videos
4. Deploy to a web host (GitHub Pages, Netlify, Vercel, etc.)

## 🎨 Customization Guide

### 1. **Personal Information**
   - **Name**: Change "Zakaria Najih" throughout the HTML
   - **Email**: Replace `your.email@example.com` in the Contact section
   - **Phone**: Update phone number (currently placeholder: +212XXXXXXXXX)
   - **University**: Modify "Private University of Marrakech"

### 2. **Portfolio Projects**
   Replace the 6 placeholder portfolio items with your actual projects:

   ```html
   <div class="portfolio-item">
       <div class="portfolio-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
           <div class="play-icon">▶</div>
       </div>
       <h3>Your Project Title</h3>
       <p class="project-type">Project Category (Short Form, Long Form, etc.)</p>
       <p class="project-description">Brief description of your project</p>
   </div>
   ```

   **Project Type Examples:**
   - Short Form / TikTok & Instagram Reels
   - Long Form / YouTube
   - Commercial / Brand Video
   - Music Video
   - Podcast Trailer
   - Event Highlight Reel

### 3. **Add Portfolio Images/Videos**
   Replace the gradient backgrounds with actual thumbnail images:
   
   ```html
   <div class="portfolio-image" style="background-image: url('path/to/your/image.jpg'); background-size: cover;">
   ```

### 4. **Social Media Links**
   Update the social media links in the Contact section:
   ```html
   <a href="https://instagram.com/yourusername" class="social-link">Instagram</a>
   <a href="https://youtube.com/@yourchannel" class="social-link">YouTube</a>
   <a href="https://linkedin.com/in/yourprofile" class="social-link">LinkedIn</a>
   <a href="https://tiktok.com/@yourusername" class="social-link">TikTok</a>
   ```

### 5. **Color Theme**
   To change the color scheme, modify these CSS gradient colors in `styles.css`:
   
   Current theme: Purple to Blue gradient
   ```css
   linear-gradient(135deg, #667eea 0%, #764ba2 100%)
   ```

   Other popular combinations:
   - Ocean Blue: `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`
   - Sunset: `linear-gradient(135deg, #fa709a 0%, #fee140 100%)`
   - Forest: `linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)`

### 6. **About Section**
   Update your bio and experience in the About section with relevant information about:
   - Your experience level
   - Your specialties (short-form, long-form, commercials, etc.)
   - Your education and current projects
   - Your unique approach to video editing

## 📁 File Structure

```
port/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # JavaScript functionality
├── README.md           # This file
└── assets/             # (Create this folder for images/videos)
    ├── portfolio/      # Portfolio project thumbnails
    ├── profile/        # Profile picture (optional)
    └── ...
```

## 🚀 Deployment Options

### GitHub Pages (Free)
1. Create a GitHub repository
2. Push these files to the repository
3. Enable GitHub Pages in repository settings
4. Your site will be live at `yourusername.github.io/port`

### Netlify (Free)
1. Connect your GitHub repository or drag & drop files
2. Netlify automatically deploys any changes
3. Get a custom domain option

### Vercel (Free)
1. Import your repository
2. Deploy with one click
3. Get automatic updates when you push changes

### Traditional Web Hosting
1. Upload files via FTP
2. Your portfolio is instantly live

## 📱 Features

✅ Fully Responsive Design (Mobile, Tablet, Desktop)
✅ Smooth Scroll Navigation
✅ Professional Typography
✅ Animated Elements
✅ SEO Friendly
✅ Fast Loading
✅ Modern Color Scheme
✅ Easy to Customize

## 🔧 Adding More Features

### Contact Form
To add a functional contact form, you can use:
- Formspree (free form backend)
- Netlify Forms (if hosting on Netlify)
- EmailJS (client-side email)

### Video Embedding
To embed video demos, add an iframe in portfolio items:
```html
<iframe width="100%" height="315" src="https://www.youtube.com/embed/VIDEO_ID" frameborder="0"></iframe>
```

### Testimonials Section
Add a new section for client testimonials:
```html
<section id="testimonials" class="testimonials">
    <div class="container">
        <h2>Client Testimonials</h2>
        <!-- Add testimonial cards here -->
    </div>
</section>
```

## 📧 Support

For any questions about customizing your portfolio, feel free to refer to this README or modify the code directly.

## � Progressive Web App (PWA) Features

Your portfolio is now a **Progressive Web App**, which means:

### ✅ What's Included

1. **Installable**: Users can install your portfolio on their home screen (iOS, Android, Desktop)
2. **Offline Support**: Portfolio works offline thanks to Service Worker caching
3. **App-like Experience**: Runs in standalone mode without browser UI
4. **Fast Loading**: Intelligent caching strategy serves content instantly
5. **App Shortcuts**: Quick access to Portfolio and Contact sections from home screen

### 🛠️ PWA Files

- **`manifest.json`**: PWA configuration and metadata
- **`service-worker.js`**: Offline caching and background sync logic
- **PWA Meta Tags**: Added to `index.html` for iOS and Android support

### 📥 How to Install

#### On Mobile (Android/Chrome):
1. Open the portfolio in Chrome
2. Tap the menu button (⋮) → "Install app" or "Add to Home screen"
3. Your portfolio appears as a native app icon

#### On Mobile (iOS/Safari):
1. Open the portfolio in Safari
2. Tap Share → "Add to Home Screen"
3. Your portfolio appears on the home screen

#### On Desktop (Windows/macOS/Linux):
1. Open the portfolio in Chrome or Edge
2. Click the install button in the address bar
3. Or: Menu (⋮) → "Install app"
4. Launch from your applications menu

### 🔄 Offline Functionality

- All CSS, JavaScript, and HTML files are cached
- Portfolio loads instantly even without internet
- Smooth navigation works completely offline
- Returns to online mode automatically when connection restores

### 🎯 Customization

To customize PWA settings, edit `manifest.json`:

```json
{
  "name": "Your Full App Name",
  "short_name": "Short Name",
  "start_url": "/",
  "theme_color": "#667eea",
  "background_color": "#ffffff"
}
```

**Fields to modify:**
- `name`: Full application name
- `short_name`: Name shown under app icon
- `theme_color`: Primary color for browser UI
- `background_color`: Splash screen background color
- `start_url`: Page to load when app opens

### 📊 Testing PWA

1. Open DevTools (F12)
2. Go to **Application** tab
3. Check **Manifest** - verify it loads correctly
4. Check **Service Workers** - verify it's registered and active
5. Check **Storage** - view cached files
6. Test offline mode by going **Offline** → reload page

### 🚀 Deployment Requirements

PWA works best on HTTPS (deployed websites). Localhost works fine for development.

For production deployment:
- ✅ GitHub Pages - Automatically HTTPS
- ✅ Netlify - Automatically HTTPS
- ✅ Vercel - Automatically HTTPS
- ✅ Any HTTPS hosting provider

### 📝 Tips for Success

1. **Quality over quantity**: Showcase your best work
2. **Keep it updated**: Add new projects regularly
3. **Mobile first**: Test on mobile devices frequently
4. **Fast loading**: Compress images before uploading
5. **Professional tone**: Maintain consistent branding
6. **Call to action**: Make it easy for clients to contact you
7. **Test PWA**: Regularly test installation and offline functionality

---

**Last Updated**: May 2026
**Portfolio Owner**: Zakaria Najih
