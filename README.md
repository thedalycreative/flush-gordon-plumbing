<div align="center">

<img src="favicon.svg" width="88" alt="Flush Gordon rocket-plunger logo">

# Flush Gordon Plumbing

### *Saviour of the universe (and your dunny)*

A one-page website for a fictional Perth plumbing business, styled as a 1930s sci-fi serial poster.
Designed and built by **[The Daly Creative](https://thedalycreative.com)** as a portfolio piece.

[![Live site](https://img.shields.io/badge/🚀_Live_site-flush--gordon--plumbing.vercel.app-e63946?style=for-the-badge)](https://flush-gordon-plumbing.vercel.app)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![No dependencies](https://img.shields.io/badge/dependencies-0-ffd166?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-0b1033?style=flat-square)

</div>

---

<p align="center">
  <img src="docs/screenshot-desktop.jpg" alt="Desktop view of the Flush Gordon hero: shaded retro headline beside a rocket built from a plunger" width="72%">
  &nbsp;
  <img src="docs/screenshot-mobile.jpg" alt="Mobile view of the same hero section" width="22%">
</p>

> **Heads up:** Flush Gordon Plumbing isn't a real business. The phone number, prices and reviews are placeholders, and the site says so in a banner at the top.

## 📖 The brief

Tradies are some of the most common small-business web clients, and most of their sites look the same: stock photo of a van, blue and white, a phone number. I wanted a piece that shows a tradie site can do everything a client needs (call now, get a quote, check coverage, build trust) **and** have a personality people remember.

The pun led to the concept: *Flash Gordon* → **Flush Gordon**, a plumbing hero who saves Perth homes from leaks. Everything else follows the retro sci-fi serial theme:

| Plumbing thing | Sci-fi treatment |
| --- | --- |
| Logo & hero art | A rocket built from a plunger (cup nose cone, handle hull, pipe-fitting fins) |
| Service list | "Our arsenal" |
| How it works | "Mission briefing", four numbered steps |
| Service areas | "Patrol zones" across the Perth galaxy |
| Reviews | "Transmissions received" |
| Quote form | "Send the signal 🚀" |

## ✨ Features

- **One-page layout** with sticky nav and smooth scrolling: hero, services, process, service areas, reviews, FAQ, quote form, footer
- **Click-to-call** emergency buttons (`tel:` links) up top and beside the form, where people on phones need them
- **Suburb checker:** type a Perth suburb or postcode and get an instant answer about coverage (postcode ranges 6000–6199 and Mandurah 6208–6214)
- **Quote form with friendly validation:** Australian phone format, optional email, required service, urgency radios, with a personalised confirmation message
- **Animated SVG hero:** hovering rocket, flickering flame, orbiting ring and floating water droplets, all in CSS with no libraries
- **Native FAQ accordion** using `<details>`/`<summary>`, so it works without JavaScript
- **Scroll-reveal** on cards with `IntersectionObserver`
- **LocalBusiness structured data** (`Plumber` schema) and Open Graph tags for link previews
- **Zero dependencies, zero build step**

## ♿ Accessibility

Accessibility shaped the build from the start:

- Skip link, landmark regions and labelled sections (`aria-labelledby`)
- Every form field has a visible `<label>`; errors are linked with `aria-describedby` and `aria-invalid`, and focus moves to the first problem field
- Form status and suburb results are announced with `aria-live`
- Mobile menu toggle uses `aria-expanded` and closes with <kbd>Esc</kbd>, returning focus to the button
- High-visibility gold focus rings on everything interactive
- Text colours checked for contrast (the red and gold accent labels were darkened during testing to pass)
- All animation is switched off for people with `prefers-reduced-motion` turned on
- Decorative SVGs and emoji are hidden from screen readers; star ratings have a text label

### 🐛 A bug worth mentioning

Browser testing caught a sneaky one. Originally, field errors cleared on `blur`. If someone fixed a field and went straight for the Send button, the press itself blurred the field, the error message vanished, the layout shifted up and **the button moved out from under the pointer**, so the click never landed. Errors now clear as the person types (`input`/`change`), so nothing moves at click time.

## 🎨 Design system

| Token | Colour | Used for |
| --- | --- | --- |
| `--space` | ![#0b1033](https://placehold.co/14x14/0b1033/0b1033.png) `#0b1033` | Backgrounds, borders, hard shadows |
| `--red` | ![#e63946](https://placehold.co/14x14/e63946/e63946.png) `#e63946` | Primary buttons, accents |
| `--gold` | ![#ffd166](https://placehold.co/14x14/ffd166/ffd166.png) `#ffd166` | Headlines, focus rings, highlights |
| `--cream` | ![#f1faee](https://placehold.co/14x14/f1faee/f1faee.png) `#f1faee` | Page background, text on dark |
| `--sky` | ![#8ecae6](https://placehold.co/14x14/8ecae6/8ecae6.png) `#8ecae6` | Water droplets, secondary accent |

**Type:** [Bungee Shade](https://fonts.google.com/specimen/Bungee+Shade) for the poster headline, [Bungee](https://fonts.google.com/specimen/Bungee) for headings and buttons, [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) for body text.

**Signature details:** chunky offset "comic" shadows on cards and buttons, a conic-gradient sunburst behind the hero, and a diagonal-stripe pattern on the quote section.

## 🗂️ Project structure

```
flush-gordon-plumbing/
├── index.html      # All page content and structured data
├── styles.css      # Design tokens, layout, animation, responsive rules
├── script.js       # Nav, suburb checker, form validation, scroll reveal
├── favicon.svg     # Rocket-plunger logo mark
├── og-image.jpg    # Social share preview (1200×630)
├── vercel.json     # Clean URLs and caching headers
└── docs/           # README screenshots
```

## 🚀 Run it locally

No install needed. Clone it and open `index.html`, or serve it:

```bash
git clone https://github.com/thedalycreative/flush-gordon-plumbing.git
cd flush-gordon-plumbing
npx serve .
```

## ☁️ Deployment

Hosted on **Vercel**, connected to this repo. Every push to `main` deploys to production automatically, and pull requests get their own preview URL.

## 🔭 Ideas for next time

- Connect the quote form to a real inbox (Formspree, Resend or a Vercel function)
- Photo upload on the quote form so customers can show the problem
- A "what's that noise?" interactive troubleshooter

## 👋 About

Made by **Tim Daly** at [The Daly Creative](https://thedalycreative.com), a Perth web developer and front-end coding trainer.
Want a site with this much personality for your business? [Get in touch](https://thedalycreative.com).

<sub>Flush Gordon is a parody name for a fictional business and isn't affiliated with any film, comic or real plumbing company.</sub>
