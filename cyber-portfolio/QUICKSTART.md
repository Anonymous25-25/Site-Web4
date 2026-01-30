# 🚀 Quick Start Guide

Get your cybersecurity portfolio up and running in minutes!

## 📋 Prerequisites

- A web browser (Chrome, Firefox, Safari, Edge)
- A code editor (optional, for customization)
- Web hosting (optional, for deployment)

## ⚡ Quick Start (3 Steps)

### Step 1: Open the Website

#### Option A: Direct File Opening
Simply double-click `index.html` to open in your default browser.

#### Option B: Local Server (Recommended)
Open terminal/command prompt in the project folder and run:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if installed)
npx http-server
```

Then visit: `http://localhost:8000`

### Step 2: Test the Features

Try these features:
- ✅ Click the ⚙️ settings button to change theme/language
- ✅ Scroll down to see animations
- ✅ Resize browser to test responsive design
- ✅ Navigate between all pages
- ✅ Fill out the contact form
- ✅ Try the login form (demo mode)

### Step 3: Customize (Optional)

#### Update Personal Info
Find and replace these in HTML files:
- "Younes Boussedari" → Your name
- "+212 6 2831 5771" → Your phone
- Email addresses → Your email
- Social links → Your profiles

#### Replace Images
1. Prepare your images (see `assets/images/README.md`)
2. Place them in `assets/images/` folder
3. Replace filenames in HTML if needed

#### Change Domain
Before deploying, find/replace:
- `https://yourdomain.com` → Your actual domain

## 🌐 Deploy to Hosting

### GitHub Pages (Free)

1. Create a GitHub repository
2. Upload all files (or push via git)
3. Go to Settings → Pages
4. Select branch (usually `main`)
5. Your site is live at: `https://username.github.io/repository-name`

### Netlify (Free, Drag & Drop)

1. Go to [netlify.com](https://netlify.com)
2. Sign up/login
3. Drag the entire `cyber-portfolio` folder and drop it
4. Your site is live instantly!

### Vercel (Free)

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login
3. Import your repository or upload files
4. Deploy with one click

### Traditional Web Hosting

1. Buy a domain and hosting
2. Use FTP/SFTP to upload all files
3. Point domain to hosting
4. Done!

## 🎨 Customize Colors

Edit `assets/css/style.css` and find:

```css
:root {
    --accent-primary: #18D1FC;  /* Main cyan color */
    --bg-primary: #0A0E1A;     /* Dark background */
    /* ... more variables ... */
}
```

## 🌍 Add More Translations

Edit `assets/js/script.js`:

```javascript
const translations = {
    en: { /* English translations */ },
    fr: { /* French translations */ },
    ar: { /* Arabic translations */ },
    // Add your language here:
    es: { /* Spanish translations */ }
};
```

## 📱 Test on Mobile

1. Open browser DevTools (F12)
2. Click device toolbar icon (Ctrl+Shift+M)
3. Select different devices
4. Test all features

## 🔧 Common Issues

### Issue: Images not showing
**Solution**: Make sure images exist in `assets/images/` folder

### Issue: Styling broken
**Solution**: Check that `assets/css/style.css` is linked correctly

### Issue: JavaScript not working
**Solution**: Check browser console (F12) for errors

### Issue: Form not sending
**Solution**: Currently demo mode - connect to backend or use Formspree

## 📧 Add Real Contact Form

Option 1: Formspree (Free tier available)
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint URL
3. Update form action in `contact.html`

Option 2: Backend Server
1. Set up a server (Node.js, PHP, Python, etc.)
2. Create form handling endpoint
3. Update form action in `contact.html`

## 🔐 Add Real Login

Currently login is demo only. To add real authentication:

1. Choose an auth solution (Auth0, Firebase Auth, custom)
2. Integrate with your backend
3. Update `login.html` form handling
4. Add protected routes

## 📊 Analytics (Optional)

Add analytics to track visitors:
- Google Analytics
- Plausible (privacy-friendly)
- Umami (self-hosted)

Add script before `</head>` in all HTML files.

## 🎯 Next Steps

1. ✅ Test all features locally
2. ✅ Customize with your information
3. ✅ Replace placeholder images
4. ✅ Update domain references
5. ✅ Deploy to hosting
6. ✅ Test live site
7. ✅ Share on social media!

## 💡 Pro Tips

- Keep image files small (< 100KB each)
- Use WebP format for better compression
- Test on multiple browsers
- Check mobile performance
- Update content regularly
- Add new articles as you learn

## 🆘 Need Help?

Check the main README.md for:
- Detailed feature documentation
- Complete project structure
- Advanced customization options
- Design system documentation

---

**Your portfolio is ready to impress! 🚀**
