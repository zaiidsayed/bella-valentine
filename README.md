# Bella — Kinetic Scroll Experience

A sophisticated, scroll-driven interactive website built with React, GSAP, and Lenis smooth scrolling.

## Features

- **Smooth inertial scrolling** powered by Lenis
- **Kinetic typography** that reacts to scroll velocity
- **Horizontal scroll sections** while scrolling vertically
- **Animated background layer** with continuous motion
- **GSAP ScrollTrigger** for precise scroll-based animations
- **Modern CSS variables** for consistent styling

## Tech Stack

- Vite + React
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- CSS Variables + Modern Layout

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── BackgroundLayer.jsx    # Animated background with gradients
│   ├── Hero.jsx               # Kinetic hero section
│   ├── KineticText.jsx        # Scroll-velocity reactive text
│   └── HorizontalSection.jsx  # Horizontal scroll section
├── App.jsx                    # Main app with Lenis integration
├── main.jsx                   # React entry point
└── index.css                  # Global styles and CSS variables
```

## Key Implementation Details

- **Lenis Integration**: Smooth scrolling is integrated with GSAP ScrollTrigger via requestAnimationFrame
- **Velocity Tracking**: Scroll velocity is tracked to create kinetic typography effects
- **Continuous Motion**: Background animations run continuously, not just on scroll
- **Horizontal Scrolling**: Sections can move horizontally while the page scrolls vertically

