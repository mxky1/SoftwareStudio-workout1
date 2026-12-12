# CLAUDE.md — Smart Color-Changing Bottle Landing Page

This file defines the project guidelines, architecture, design standards, and development workflow for the **Smart Color-Changing Bottle** one-page product landing page.

## 1. Project Overview
- **Product Name:** Smart Color-Changing Bottle
- **Concept:** A modern, insulated thermal water bottle featuring a passive thermochromic exterior that changes color based on the temperature of the drink inside, keeping beverages hot or cold while providing an instant visual temperature cue.
- **Goal:** Create a responsive, accessible, beginner-friendly, one-page marketing website built with plain HTML, CSS, and JavaScript.

## 2. Tech Stack & File Structure
Keep the project simple and dependency-free (no frameworks or bundlers required):
```text
my-first-website/
├── CLAUDE.md          # Project guidelines and conventions (this file)
├── index.html         # Semantic one-page HTML structure
├── styles.css         # Design tokens, layout, responsive styles, and animations
├── script.js          # Smooth scrolling, mobile nav, temperature preview, demo modals/forms
└── assets/            # Local product imagery and icons
```

## 3. Required Sections & Navigation
The top navigation bar must include links that smoothly scroll to each corresponding section ID:
1. **Image** (`#image`) — Hero section featuring a large, high-resolution product image and primary call-to-action.
2. **Details** (`#details`) — Product features and a clear explanation of how the thermochromic color-changing technology works (including an interactive temperature preview).
3. **Pros** (`#pros`) — Key advantages of the bottle.
4. **Cons** (`#cons`) — Honest limitations and care requirements.
5. **Review** (`#review`) — Sample reviews **explicitly labeled as illustrative examples, not real customer testimonials**.
6. **Buy** (`#buy`) — Pricing display and a **Buy Now** demo interaction with **no real payment processing**.
7. **Contact** (`#contact`) — Bottom contact section with a front-end demo inquiry form and placeholder contact info.

## 4. Design & Visual Guidelines
- **Aesthetic:** Modern, minimal, and premium (inspired by contemporary hardware/lifestyle brands).
- **Color Palette (Temperature-Inspired):**
  - Surface / Background: Crisp off-white (`#F8FAFC`) & pure white cards (`#FFFFFF`), with deep slate ink (`#0F172A`) for primary text and muted slate (`#475569`) for secondary copy.
  - Cold Accent: Glacier Blue (`#0284C7` / `#38BDF8`)
  - Neutral Accent: Cool Graphite (`#64748B`)
  - Hot Accent: Ember Coral (`#EA580C` / `#F97316`)
- **Typography:** Clean geometric/humanist sans-serif (`Plus Jakarta Sans` / `Inter` via Google Fonts with system-UI fallbacks), generous whitespace, clear visual hierarchy.
- **Motion & Transitions:**
  - Smooth anchor scrolling and sticky glassmorphic navbar.
  - Subtle scroll-reveal fade/slide animations using `IntersectionObserver` (respecting `prefers-reduced-motion`).
  - Smooth hover states and interactive temperature color transitions.
- **Responsiveness:** Mobile-first CSS Grid and Flexbox layouts supporting mobile (`< 640px`), tablet (`640px–1024px`), and desktop (`> 1024px`), including a collapsible mobile navigation menu.

## 5. Content & Honesty Standards
- **Sample Reviews:** Every review card and the section header must clearly state that the reviews are *example/sample reviews* and not real customer testimonials.
- **Demo Checkout & Contact:** The "Buy Now" button and contact form must clearly indicate they are interactive demos with no real payment processing, backend storage, or external submissions.
- **Balanced Pros & Cons:** Present realistic benefits alongside honest drawbacks (e.g., hand-wash recommended, not microwave-safe).

## 6. Code Quality & Beginner-Friendly Conventions
- Use semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and accessible ARIA labels where needed.
- Use CSS custom properties (`:root` variables) for colors, spacing, shadows, and typography.
- Keep JavaScript modular, readable, and well-commented so a beginner can understand how each interactive feature works.
- Validate HTML, check for console/runtime errors, and test responsive layouts across viewports before finishing.

## 7. Deployment & Publishing Rule
- **Do not publish, deploy, or push** this project to any hosting service or remote repository without explicit permission from the user.
