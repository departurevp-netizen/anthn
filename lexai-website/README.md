# LexAI Solutions Website

A modern, professional website for LexAI Solutions - Document automation built for legal trust. AI-powered NDA and contract workflows for law firms in Tallinn, Estonia.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices (desktop, tablet, mobile)
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Accessibility**: Built with accessibility in mind (ARIA labels, keyboard navigation, semantic HTML)
- **Form Validation**: Real-time form validation with helpful error messages
- **Smooth Scrolling**: Smooth scroll navigation between sections
- **Mobile Menu**: Hamburger menu for mobile devices
- **SEO Optimized**: Semantic HTML structure with proper meta tags

## File Structure

```
lexai-website/
├── index.html          # Main HTML file
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Sections

1. **Hero Section**: Eye-catching hero banner with company tagline and call-to-action
2. **Why LexAI**: Key benefits and features
3. **How It Works**: Step-by-step workflow explanation
4. **Compliance**: GDPR and EU AI Act compliance information
5. **About**: Company background and founder information
6. **Contact**: Contact form and company information
7. **Footer**: Additional links and social media

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables and Flexbox/Grid
- **JavaScript (Vanilla)**: No frameworks required
- **Google Fonts**: Inter, Lato, and IBM Plex Sans fonts

## Getting Started

1. Clone or download this repository
2. Open `index.html` in a web browser
3. No build process or dependencies required!

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Colors

Edit the CSS variables in `styles.css` at the top of the file:

```css
:root {
    --primary-color: #1e3a8a;
    --primary-dark: #1e40af;
    --primary-light: #3b82f6;
    /* ... other variables ... */
}
```

### Content

- Update text content directly in `index.html`
- Modify section structure as needed
- Add or remove sections by following the existing pattern

### Form Submission

The contact form currently shows a success message. To connect it to a backend:

1. Update the `initContactForm()` function in `script.js`
2. Replace the setTimeout simulation with an actual API call
3. See the commented code in `script.js` for an example using `fetch()`

## Image Assets

The website references a hero banner image (`lexai-banner.jpg`). You can:
- Add your own banner image in the root directory
- Or update the image path in `index.html` (line 39)

## Performance

- Lightweight CSS (no heavy frameworks)
- Vanilla JavaScript (no dependencies)
- Optimized for fast loading times
- CSS and JS are minification-ready

## Accessibility Features

- ARIA labels and roles
- Keyboard navigation support
- Focus states for interactive elements
- Semantic HTML structure
- Screen reader friendly

## License

© 2025 LexAI Solutions. All rights reserved.

## Contact

For questions or support, please contact: contact@lexaisolutions.com

---

Built with ❤️ for LexAI Solutions

