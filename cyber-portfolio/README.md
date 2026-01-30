# 🛡️ Cybersecurity Portfolio Website

A professional, high-end cybersecurity portfolio website for Younes Boussedari, a Junior Penetration Tester. Built with pure HTML5, CSS3, and Vanilla JavaScript - no frameworks, no libraries.

## 🚀 Features

### Core Functionality
- ✅ **Multi-language Support** (English, French, Arabic) with RTL support
- ✅ **Dark/Light Theme** switching with persistent storage
- ✅ **Custom Accent Colors** (Cyan, Purple, Green, Orange)
- ✅ **Font Size Control** (Normal, Large)
- ✅ **Fully Responsive** (Desktop, Tablet, Mobile)
- ✅ **Smooth Animations** and transitions
- ✅ **SEO Optimized** with meta tags and sitemap

### Pages
1. **Home** (`index.html`) - Hero section, Services, Skills preview, Featured articles
2. **About Me** (`about.html`) - Profile, Skills breakdown, Progress tracking
3. **Tools** (`tools.html`) - 30 tools organized by category (Offensive, Defensive, Linux)
4. **Articles** (`articles.html`) - Knowledge base and research writeups
5. **Dashboard** (`dashboard.html`) - Personal stats, Terminal widget, Activity log
6. **Login** (`login.html`) - Secure login page with two-card design
7. **Contact** (`contact.html`) - Contact form and social links

### Design Elements
- 🎨 Dark cyber theme with neon accents
- ✨ Glassmorphism cards and panels
- 🌐 Circuit line animations
- 💫 Particle effects
- 📱 Mobile-first responsive design
- ♿ Accessible (ARIA labels, semantic HTML)

## 📁 Project Structure

```
cyber-portfolio/
├── assets/
│   ├── css/
│   │   └── style.css          # Global styles with design system
│   ├── js/
│   │   └── script.js          # Core functionality & animations
│   ├── images/
│   │   ├── og-image.jpg       # OpenGraph image
│   │   ├── article-*.jpg      # Article thumbnails
│   │   └── profile-placeholder.jpg  # Profile image placeholder
│   └── icons/                # Site icons (optional)
├── index.html                 # Home page
├── about.html                # About page
├── tools.html                # Tools page
├── articles.html             # Articles page
├── dashboard.html            # Dashboard page
├── login.html               # Login page
├── contact.html             # Contact page
├── sitemap.xml             # SEO sitemap
├── robots.txt              # SEO robots file
└── README.md              # This file
```

## 🎯 Customization

### Personal Information

Replace the following placeholders with your own information:

**In HTML files:**
- Name: "Younes Boussedari"
- Email: Update contact form and contact page
- Phone: "+212 6 2831 5771"
- Social Links:
  - GitHub: `https://github.com/Anonymous25-25`
  - LinkedIn: `https://www.linkedin.com/in/youness-boussedari-34a93136b`
  - Twitter/X: `https://x.com/bwsdary27603`
  - Instagram: `https://www.instagram.com/anony_mous_25_25`

### Images

Replace placeholder images:
1. **Profile Image**: `/assets/images/profile-placeholder.jpg`
2. **Article Images**: `/assets/images/article-*.jpg`
3. **OG Image**: `/assets/images/og-image.jpg` (1200x630px recommended)

### Domain Update

Before deploying, update domain references:
1. In all HTML files: Update `https://yourdomain.com` to your actual domain
2. In `sitemap.xml`: Update all URLs
3. In `robots.txt`: Update sitemap URL

### Color Scheme

Edit CSS variables in `/assets/css/style.css`:

```css
:root {
    --accent-primary: #18D1FC;      /* Main accent color */
    --accent-secondary: #20C5FA;    /* Secondary accent */
    --accent-purple: #5E67F1;       /* Purple variant */
    --accent-pink: #F43F5E;         /* Pink variant */
    --accent-green: #00FF9C;         /* Green variant */
    --accent-red: #EF4444;           /* Red variant */
}
```

### Translations

Add or modify translations in `/assets/js/script.js`:

```javascript
const translations = {
    en: { ... },
    fr: { ... },
    ar: { ... }
};
```

## 🚀 Deployment

### Option 1: Static Hosting (Recommended)

Deploy to any static hosting service:
- **GitHub Pages** - Free, easy setup
- **Netlify** - Free with drag & drop
- **Vercel** - Free, great performance
- **Cloudflare Pages** - Free, global CDN

### Option 2: Traditional Hosting

1. Upload all files to your web server
2. Ensure proper MIME types are set
3. Test all functionality

### Option 3: Local Development

Use a simple HTTP server:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (requires http-server)
npx http-server

# PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## 🔧 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔐 Security Notes

### For Production Deployment

1. **Update Contact Form**: Currently logs to console - connect to backend
2. **Login Page**: Currently demo only - implement real authentication
3. **HTTPS**: Ensure SSL certificate is installed
4. **CSP**: Consider adding Content Security Policy headers
5. **Rate Limiting**: Add rate limiting to forms

### Disclaimer

Add to footer:
> All content on this website is for educational and ethical purposes only.

## 🎨 Design System

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Monospace Font**: Fira Code (for terminal/code)

### Colors
- **Background**: Dark navy (#0A0E1A)
- **Primary Accent**: Cyan (#18D1FC)
- **Secondary Accent**: Purple (#5E67F1)
- **Success**: Green (#00FF9C)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#EF4444)

### Spacing Scale
- XS: 0.5rem (8px)
- SM: 1rem (16px)
- MD: 1.5rem (24px)
- LG: 2rem (32px)
- XL: 3rem (48px)
- 2XL: 4rem (64px)

## 📊 Performance

- ⚡ Fast load time (< 2s)
- 📦 Minimal dependencies
- 🎯 Optimized images
- 🔄 CSS animations (GPU accelerated)

## 🤝 Contributing

This is a personal portfolio, but feel free to:
- Fork the project
- Use it as a template
- Customize for your needs

## 📄 License

This project is open source and available for personal and commercial use.

## 📧 Contact

- **Email**: younes.boussedari@email.com
- **GitHub**: https://github.com/Anonymous25-25
- **LinkedIn**: https://www.linkedin.com/in/youness-boussedari-34a93136b

## 🙏 Acknowledgments

- Design inspiration from modern cybersecurity aesthetics
- Icons using emoji for lightweight implementation
- Fonts from Google Fonts

---

Built with ❤️ using pure HTML, CSS, and JavaScript
