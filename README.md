# Diti's Mediterrano Website

A modern, professional, and visually appealing website for Diti's Mediterrano - an authentic Mediterranean cuisine restaurant located in Tirana, Albania.

![Restaurant Website](https://img.shields.io/badge/Restaurant-Website-d4a574?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🍽️ About

This website showcases Diti's Mediterrano, featuring authentic Mediterranean cuisine with a warm and inviting atmosphere. The site is designed to encourage reservations, highlight special offers, and reflect the restaurant's brand personality.

**Restaurant Details:**
- **Name:** Diti's Mediterrano
- **Cuisine:** Mediterranean
- **Location:** Tirana, Albania
- **Contact:** ditismediterrano@gmail.com
- **Hours:** Everyday 11:00 - 23:00

## ✨ Features

### Design & User Experience
- **Responsive Design** - Fully responsive across all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Clean, professional interface with Mediterranean color scheme
- **Smooth Animations** - Elegant scroll animations and hover effects
- **Fast Loading** - Optimized for performance

### Sections
1. **Hero Section** - Eye-catching landing area with call-to-action buttons
2. **About Section** - Restaurant story and key features
3. **Menu Section** - Interactive menu with category filtering
4. **Special Offers** - Highlighted promotional deals
5. **Gallery** - Visual showcase of restaurant ambiance and dishes
6. **Reservation System** - Full booking form with validation
7. **Contact Section** - Contact information and location map placeholder
8. **Footer** - Quick links and social media connections

### Interactive Features
- **Mobile Navigation** - Hamburger menu for mobile devices
- **Menu Filtering** - Filter dishes by category (Appetizers, Mains, Desserts, Drinks)
- **Form Validation** - Comprehensive reservation form validation
  - Email format validation
  - Phone number validation
  - Date/time validation (within business hours)
  - Required field checks
- **Smooth Scrolling** - Seamless navigation between sections
- **Scroll Animations** - Elements fade in as you scroll
- **Active Nav Highlighting** - Current section highlighted in navigation

### Color Scheme (Mediterranean-Inspired)
- Primary Gold: `#d4a574` - Warm, inviting accent color
- Navy Blue: `#2c3e50` - Professional, sophisticated base
- Mediterranean Blue: `#3498db` - Fresh, coastal accent
- Accent Red: `#e74c3c` - Vibrant highlight color

## 📁 Project Structure

```
ditis-mediterrano-website/
│
├── css/
│   └── styles.css          # All styling and responsive design
│
├── js/
│   └── script.js           # Interactive functionality
│
├── images/                  # Image assets (placeholder folder)
│
├── assets/                  # Additional assets (placeholder folder)
│
├── index.html              # Main HTML file
│
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or build tools required

### Installation

1. **Clone or Download the Repository**
   ```bash
   git clone <repository-url>
   cd ditis-mediterrano-website
   ```

2. **Open the Website**
   - Simply open `index.html` in your web browser
   - Or use a local server for better performance:
   
   **Using Python:**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   Then navigate to `http://localhost:8000`

   **Using Node.js (with http-server):**
   ```bash
   npx http-server
   ```

   **Using VS Code Live Server:**
   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

## 💻 Usage

### Customization

#### Updating Restaurant Information
Edit the HTML file (`index.html`) to update:
- Restaurant name and branding
- Menu items and prices
- Contact information
- Opening hours
- Special offers

#### Changing Colors
Modify CSS variables in `css/styles.css`:
```css
:root {
    --primary-color: #d4a574;      /* Main brand color */
    --secondary-color: #2c3e50;    /* Secondary color */
    --accent-color: #e74c3c;       /* Accent highlights */
}
```

#### Adding Real Images
Replace image placeholders in the HTML:
1. Add your images to the `images/` folder
2. Update the `<div class="image-placeholder">` elements with actual `<img>` tags
3. Example:
   ```html
   <!-- Replace this -->
   <div class="image-placeholder"><span>Restaurant Interior</span></div>
   
   <!-- With this -->
   <img src="images/restaurant-interior.jpg" alt="Restaurant Interior">
   ```

### Form Integration
The reservation form currently logs submissions to the console. To integrate with a backend:

1. Update the form submission handler in `js/script.js`
2. Send data to your server endpoint:
   ```javascript
   fetch('your-api-endpoint', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData)
   })
   ```

## 📱 Responsive Breakpoints

- **Desktop:** 1200px and above
- **Tablet:** 768px - 1199px
- **Mobile:** Below 768px
- **Small Mobile:** Below 480px

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **Vanilla JavaScript** - No frameworks or libraries
- **Google Fonts** - Playfair Display & Poppins fonts

## 📝 Future Enhancements

Potential features to add:
- [ ] Backend integration for reservations
- [ ] Real-time availability checking
- [ ] Online ordering system
- [ ] Customer reviews section
- [ ] Instagram feed integration
- [ ] Multi-language support
- [ ] Email notification system
- [ ] Google Maps integration
- [ ] Image lightbox gallery

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Contact

For questions or support regarding this website:
- **Email:** ditismediterrano@gmail.com
- **Location:** Tirana, Albania

## 🙏 Acknowledgments

- Designed with passion for authentic Mediterranean cuisine
- Inspired by modern restaurant web design trends
- Built with accessibility and user experience in mind

---

**Enjoy exploring Diti's Mediterrano website!** 🍽️✨
