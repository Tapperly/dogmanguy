# Guy Yeaman Dog Training Website

Professional dog training website for Guy Yeaman, serving the Reno/Tahoe, Carson City, and Gardnerville areas of Nevada.

## Features

- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **Service Showcase**: Comprehensive overview of training services offered
- **Location Information**: Details about class locations in Northern Nevada
- **Contact Form**: Easy-to-use contact form for potential clients
- **Smooth Navigation**: Sticky header with smooth scrolling to sections

## File Structure

```
dogmanguy/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── images/             # Directory for images
│   └── guy-training.jpg # Placeholder for trainer photo
└── README.md           # This file
```

## Setup Instructions

1. **Add Images**: Place your images in the `images/` directory
   - `guy-with-dog.jpg` - Photo of Guy with a dog for the homepage welcome section
   - Consider adding additional photos for visual impact

2. **Update Contact Information**: Edit `index.html` to update:
   - Phone number (currently placeholder: (123) 456-7890)
   - Email address (currently: guy@dogmanguy.com)
   - Business hours
   - Specific class schedules

3. **Configure Form Submission**: The contact form currently shows an alert message. To make it functional:
   - Set up a backend service (e.g., FormSpree, EmailJS, or your own server)
   - Update the form handler in `script.js` (see comments in the file)

## Customization

### Colors
The color scheme is defined in CSS variables in `styles.css`:
- `--primary-color`: #2c5f2d (Dark green)
- `--secondary-color`: #97bf0d (Light green)
- `--accent-color`: #ff6b35 (Orange)

### Content
Edit `index.html` to update:
- About section text
- Service descriptions
- Class information
- Credentials and qualifications

## Deployment

To deploy this website:

1. **Simple hosting**: Upload all files to any web hosting service
2. **GitHub Pages**: Push to GitHub and enable Pages
3. **Netlify/Vercel**: Connect repository for automatic deployments

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Next Steps

1. Add professional photos of Guy and dogs in training
2. Set up a proper contact form backend
3. Add testimonials from satisfied clients
4. Consider adding a gallery of successful training stories
5. Add meta tags for better SEO
6. Set up analytics (Google Analytics, etc.)

## License

All rights reserved © 2026 Guy Yeaman Dog Training
