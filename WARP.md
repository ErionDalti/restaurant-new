# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

A vanilla JavaScript restaurant website for Diti's Mediterrano, featuring Mediterranean cuisine in Tirana, Albania. Built with pure HTML5, CSS3, and JavaScript - no frameworks or build tools required.

**Key Details:**
- Restaurant hours: 11:00 - 23:00 daily
- Contact: ditismediterrano@gmail.com
- Tech stack: Vanilla JS, CSS3 with CSS custom properties, semantic HTML5

## Development Commands

### Running the Site

Since this is a static site with no build process, use any of these methods:

```powershell
# Python 3 (recommended)
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (if available)
npx http-server

# Visual Studio Code Live Server extension
# Right-click index.html > "Open with Live Server"
```

Then navigate to `http://localhost:8000` (or the port shown).

### Direct File Access

For simple edits and preview, you can also open `index.html` directly in a browser, though a local server is preferred for accurate behavior testing.

## Architecture

### File Structure

```
├── index.html          # Single-page HTML with all sections
├── css/styles.css      # All styles, mobile-first responsive design
├── js/script.js        # All interactive functionality
├── images/             # Image assets (currently placeholder folder)
└── assets/             # Additional assets (currently placeholder folder)
```

### Key Design Patterns

**CSS Architecture:**
- CSS custom properties defined in `:root` for theming (primary color: `#d4a574`)
- Sections organized with clear comment blocks (e.g., `/* Navigation */`, `/* Hero Section */`)
- Responsive breakpoints: 1200px (desktop), 768px (tablet), 480px (mobile)
- Uses CSS Grid and Flexbox for layouts
- Google Fonts: Playfair Display (headings) and Poppins (body)

**JavaScript Organization:**
- Organized into functional blocks with clear comment separators
- Key features: mobile menu toggle, smooth scrolling, menu filtering, form validation, scroll animations
- Uses Intersection Observer API for scroll-triggered animations and active nav highlighting
- All DOM selections happen once at the top of each feature block

**Form Validation:**
- Client-side validation for reservation form in `js/script.js`
- Validates: email format, phone format, date (future only), time (11:00-23:00), required fields
- Currently logs to console - needs backend integration for real reservations
- Prevents double submission with `formSubmitting` flag

### Color Scheme (Mediterranean Sunset & Sea)

```css
--primary-color: #ff8c42       /* Sunset orange */
--accent-cyan: #00b4d8         /* Mediterranean cyan */
--sea-turquoise: #48cae4       /* Turquoise waters */
--sunset-coral: #ff6b6b        /* Coral sunset */
--secondary-color: #0d1b2a     /* Deep navy */
```

The color palette reflects Mediterranean sunsets (orange) meeting crystal-clear sea waters (cyan). Modify CSS custom properties in `css/styles.css` at `:root`.

## Common Development Tasks

### Adding Menu Items

Menu items are in `index.html` starting at line ~108. Each item needs:
- `data-category` attribute (appetizers, mains, desserts, drinks)
- Image placeholder or `<img>` tag
- Title, price, and description

The JavaScript filter at line 79-111 in `js/script.js` handles category filtering automatically.

### Replacing Image Placeholders

Current design uses CSS gradient placeholders. To add real images:
1. Add images to `images/` folder
2. Replace `<div class="image-placeholder">` with `<img src="images/filename.jpg" alt="Description">`
3. Ensure responsive sizing is maintained (CSS already handles this for `<img>` tags)

### Integrating Backend for Reservations

The form handler is in `js/script.js` lines 120-191. To connect to a backend:
1. Replace the `console.log()` at line 173 with a fetch/AJAX call
2. Send POST request to your API endpoint
3. Handle response (success/error) and update UI accordingly
4. Example integration point:
   ```javascript
   fetch('your-api-endpoint', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData)
   })
   ```

### Updating Restaurant Information

- **Name/Branding:** Edit `.logo h1` in `index.html` (line 18) and footer (line 467)
- **Contact Info:** Search for "ditismediterrano@gmail.com" and update all instances
- **Hours:** Update in multiple places (search for "11:00 - 23:00")
- **Special Offers:** Edit the offers grid in `index.html` starting at line 285

## Important Constraints

- **No Build Process:** Do not introduce Node.js dependencies, bundlers, or transpilation unless explicitly requested
- **Vanilla JS Only:** Do not add frameworks (React, Vue, etc.) - maintain pure JavaScript
- **Opening Hours:** When modifying time validation, ensure it matches the 11:00-23:00 restaurant hours (lines 161-170 in `js/script.js`)
- **Reservation Date Range:** Form allows reservations up to 3 months in advance (line 225-227 in `js/script.js`)
- **Responsive Design:** All changes must maintain responsiveness across mobile, tablet, and desktop

## Testing Considerations

Since there's no test suite:
- Manually test responsive breakpoints at 480px, 768px, and 1200px viewports
- Verify form validation with invalid inputs (bad email, past dates, invalid times)
- Test mobile menu toggle on narrow viewports
- Check smooth scrolling and scroll animations work properly
- Verify menu filtering shows/hides correct items for each category
