# 🚖 OM Sakthi Travels — "Miles Full of Smiles"

[![Netlify Status](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://splendorous-strudel-9dfaee.netlify.app/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-gold?style=for-the-badge&logo=googlechrome&logoColor=black)](https://splendorous-strudel-9dfaee.netlify.app/)

[![License: MIT](https://img.shields.io/badge/License-MIT-gold.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![WhatsApp API](https://img.shields.io/badge/WhatsApp-Integration-25D366?style=flat&logo=whatsapp&logoColor=white)](https://wa.me/918111036803)

🌐 **Live Deployment**: [https://splendorous-strudel-9dfaee.netlify.app/](https://splendorous-strudel-9dfaee.netlify.app/)

**OM Sakthi Travels** is a modern, high-performance web platform designed for premier cab, outstation, airport transfer, family, and business travel services across Tamil Nadu (headquartered serving **Sunguvarchatram**, **Sriperumbudur**, **Kanchipuram**, and surrounding regions).

The website delivers a luxury user experience using custom glassmorphism design elements, responsive dark themes, interactive particle effects, scroll-triggered reveal animations, dynamic counter statistics, and instant WhatsApp booking integration.

---

## 📋 Table of Contents

- [🌐 Live Demo & Deployment](#-live-demo--deployment)
- [✨ Key Features](#-key-features)
- [🛠️ Tech Stack & Architecture](#️-tech-stack--architecture)
- [🚘 Services & Fleet Offered](#-services--fleet-offered)
- [📲 WhatsApp Booking Flow](#-whatsapp-booking-flow)
- [📂 Project Directory Structure](#-project-directory-structure)
- [🚀 Quick Start & Local Setup](#-quick-start--local-setup)
- [🎨 Design Aesthetics & Highlights](#-design-aesthetics--highlights)
- [📞 Contact & Business Information](#-contact--business-information)
- [📜 License](#-license)

---

## 🌐 Live Demo & Deployment

The application is deployed live on Netlify and accessible worldwide:

🔗 **Production URL**: [https://splendorous-strudel-9dfaee.netlify.app/](https://splendorous-strudel-9dfaee.netlify.app/)

- ⚡ **Hosting Platform**: Netlify Edge Network
- 🔒 **Security**: SSL / HTTPS Encrypted
- 📱 **Compatibility**: Mobile, Tablet, & Desktop Responsive

---

## ✨ Key Features

- 🏎️ **Instant WhatsApp Ride Booking**: Custom interactive form that auto-formats ride details (Name, Phone, Pickup/Drop, Date, Vehicle Type) into a pre-filled WhatsApp message.
- 📱 **QR Code Direct Booking**: Embedded dynamic QR code enabling mobile users to scan and jump directly into a WhatsApp conversation.
- 🏆 **Interactive Statistics Counters**: Smooth numeric counter animations triggered via the native `IntersectionObserver` API.
- 🌟 **Dynamic Particle Trail**: Subtle custom gold particle cursor-following visual effects for a luxury interface feel.
- 📜 **Infinite Running Ticker**: Highlighting key services (Airport Transfers, Outstation Trips, 24/7 Availability, etc.) with smooth CSS keyframe animation.
- 📲 **Fully Responsive & Accessible Layout**: Mobile-first architecture with custom hamburger drawer navigation, overlay backdrops, and optimized hit targets.
- ⚡ **Zero External Heavy Dependencies**: Built with pure HTML5, CSS3, and Vanilla JavaScript for ultra-fast load times (<1s) and high Performance/SEO scores.

---

## 🛠️ Tech Stack & Architecture

### **Frontend Framework & Core**
- **HTML5**: Semantic document hierarchy (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`, `<address>`) tuned for search engine optimization (SEO) and accessibility.
- **CSS3 (Custom Styling System)**:
  - **Design Tokens**: CSS Root Variables for colors (`--gold`, `--gold-dark`, `--black`, `--card-bg`, `--border`), typography, and dynamic transitions.
  - **Layout Engine**: CSS Flexbox & CSS Grid for responsive multi-column sections.
  - **Visual Effects**: Radial backdrop blurs (Glassmorphism), gradient orb highlights, card hover transforms, and CSS animations.
- **Vanilla JavaScript (ES6+)**:
  - `IntersectionObserver` API for asynchronous scroll reveal triggers (`.reveal` classes) and animated stats (`.counter-val`).
  - **Event Handling & Form Encoding**: Encodes dynamic user input into URL parameters (`wa.me` schema).
  - Mouse event listener for lightweight DOM particle effects.

### **Integrations & Third-Party APIs**
- **Netlify Hosting**: Automated CDN deployment pipeline.
- **Google Fonts API**: `Poppins` (Primary UI Sans-Serif) & `Montserrat` (Display Headings & Counter Numbers).
- **WhatsApp Direct Messaging Protocol**: Direct API link schema (`https://wa.me/918111036803?text=...`).
- **QR Code Server API**: Dynamic vector/PNG QR code rendering for touchless smartphone scanning.

---

## 🚘 Services & Fleet Offered

### 🎯 Core Services
1. **✈️ Airport Pickup & Drop**: 24/7 reliable airport transfers ensuring punctual departures and stress-free arrivals.
2. **🗺️ Outstation Trips**: Long-distance travel with experienced, background-verified drivers.
3. **🏝️ Tourist Packages**: Customized sightseeing tours across South India's top tourist destinations.
4. **👨‍👩‍👧‍👦 Family Travel**: Spacious, comfortable vehicles suitable for family vacations and special occasions.
5. **💼 Business Travel**: Premium corporate transfer solutions for meetings and executive travel.
6. **🚖 Local Cab Services**: Quick city commutes and daily errands.

### 🚗 Vehicle Fleet
| Vehicle Model | Category | Capacity | Key Features |
| :--- | :--- | :--- | :--- |
| **Swift Dzire** | Sedan | 5 Seater | Air Conditioned, Economical, Smooth City & Outstation Rides |
| **Maruti Suzuki Ertiga** | MPV | 7 Seater | Extra Luggage Space, Family Trips, Long Distance Comfort |

---

## 📲 WhatsApp Booking Flow

When a user submits the booking form on the site, JavaScript extracts and validates the inputs before generating a formatted URL:

```javascript
// Data Payload Generation
const msg = 
  `Hello OM SAKTHI TRAVELS,%0A%0A` +
  `Name: ${encodeURIComponent(name)}%0A` +
  `Phone: ${encodeURIComponent(phone)}%0A` +
  `Pickup Location: ${encodeURIComponent(pickup)}%0A` +
  `Drop Location: ${encodeURIComponent(drop)}%0A` +
  `Travel Date: ${encodeURIComponent(date)}%0A` +
  `Vehicle: ${encodeURIComponent(vehicle)}%0A%0A` +
  `Please contact me regarding this booking.`;

window.open(`https://wa.me/918111036803?text=${msg}`, '_blank');
```

---

## 📂 Project Directory Structure

```
Travels/
├── 📄 index.html          # Main HTML5 Single-Page Application structure & content
├── 🎨 style.css           # Complete CSS3 Design System, Glassmorphism & Animations
├── ⚙️ app.js              # Vanilla JavaScript logic (Observers, WhatsApp Form, Particles)
├── 🖼️ hero_bg.png         # High-resolution hero background image
├── 🖼️ swift_dzire.png     # Swift Dzire sedan fleet showcase image
├── 🖼️ ertiga.png          # Maruti Suzuki Ertiga MPV fleet showcase image
└── 📝 README.md           # Professional project documentation & tech stack guide
```

---

## 🚀 Quick Start & Local Setup

No build steps, node modules, or complex compilation required!

1. **Clone the repository**:
   ```bash
   git clone https://github.com/akshayaindirasekar/Travels.git
   cd Travels
   ```

2. **Open locally**:
   - Simply double click `index.html` or open it in any web browser (Chrome, Firefox, Edge, Safari).
   - Alternatively, serve using VS Code Live Server or python HTTP server:
     ```bash
     python -m http.server 8000
     ```
   - Open `http://localhost:8000` in your browser.

---

## 🎨 Design Aesthetics & Highlights

- **Theme**: Luxury Dark Aesthetic with Gold (`#D4AF37`) and Deep Charcoal (`#0B0B0B`) color palette.
- **Glassmorphism**: Translucent card backgrounds with subtle borders and shadow effects.
- **Micro-Animations**: Hover elevations, button glow reflections, active link state updates on scroll.

---

## 📞 Contact & Business Information

- **Brand**: OM Sakthi Travels ("Miles Full of Smiles")
- **Primary Regions**: Sunguvarchatram · Sriperumbudur · Kanchipuram · Tamil Nadu
- **Phone / WhatsApp**: [+91 8111036803](https://wa.me/918111036803)
- **Live Netlify App**: [splendorous-strudel-9dfaee.netlify.app](https://splendorous-strudel-9dfaee.netlify.app/)
- **Availability**: 24/7 / 365 Days

---

© 2026 **OM Sakthi Travels**. All Rights Reserved.
