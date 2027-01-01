# Sett Paing Htin Developer Portfolio

hehe

A personal portfolio showcasing my work in software engineering, full-stack development, and system design.

## Old vs new

This fork is a redesign of the original site in [SettPaingHtin/sett-portfolio-website](https://github.com/SettPaingHtin/sett-portfolio-website). Below, the old site is on the left and the new site on the right, both in dark mode at 1280 px wide. At that width the new page is 2,488 px tall; the old one was 3,980 px.

![The old site in dark mode on the left and the new site in dark mode on the right, each shown as one full page](docs/old-vs-new/old-vs-new-dark.jpg)

Full-size screenshots: [old site](docs/old-vs-new/old-dark-full.jpg), [new site](docs/old-vs-new/new-dark-full.jpg).

### Cut from the old site

- The top navigation bar with its Work, About, Skills and "Get in touch" links.
- The hero block: the "Building software with purpose." headline, the status tag saying Sett is open to software engineering opportunities, the code-snippet card, the "Explore my work" and "Let's connect" buttons, and the "Based in" and "Education" row.
- The About section ("Curious by default.") and its UC Santa Cruz card. UC Santa Cruz is now one line under Previously.
- The Tools grid of technology tags.
- The contact card ("Let's build something meaningful.") with its "Copy email address" button. The email address is now part of the intro.
- The TaskForge project card.
- The "Signed NDA" placeholder cards for Meta and FinQuantum Dashboard, which had no preview to show. Both are now lines under Now and Previously, still marked "Signed NDA".
- The pop-up that opened from each card's "View overview" link. A card now links straight to the live project or its code.
- The green accent color and the gradient text in headings.

### New in the redesign

- A light theme. A button in the top right corner switches between dark and light, and the choice is saved for the next visit. The old site was dark only.
- A short intro beside the photo, with the email address written as a code expression.
- Now and Previously lists, one line per role, each with the place's logo.
- Six project cards with screenshots, four of them browser games. Five of the cards also hold a short muted clip of the project. One clip plays at a time: the card under the mouse, or else the card nearest the middle of the screen as you scroll.
- A strip of six overlapping photos.
- A footer of one line. The GitHub and LinkedIn buttons moved up into the intro.

The site is a React app built with Vite, and all of its text lives in `src/content.ts`.
