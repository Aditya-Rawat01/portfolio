# Portfolio redesign progress

Last updated: 2026-11-14

## Implemented

- Reworked the homepage sequence to Hero, Experience, Selected Work, Creator, Contact, and a distinct footer.
- Added the monochrome owner-supplied portrait at `public/bw.jpeg` and Capsly visual at `public/capsly.png`.
- Added a compact mobile navigation menu and persistent light/dark theme control.
- Replaced the prior warm/neutral palette and Quicksand styling with white/near-black surfaces, restrained blue accents, Plus Jakarta Sans, and Geist Mono.
- Replaced the project grid with a reusable four-project carousel, using a separate showcase data file and reusing the existing project images, stacks, and repository/demo URLs.
- Added 6.5-second auto-advance, progress bar, previous/next controls, keyboard and swipe navigation, pause-on-hover/focus/hidden-tab behavior, and reduced-motion handling.
- Added Capsly's confirmed workflow, beta limits, and live URL. Its repository link remains omitted until supplied.
- Removed the photo-frame crosshair, added the blue square before the hero name, kept the INE role on one line, and aligned Capsly's crop toward the top.
- Added New Delhi local time and current weather using Open-Meteo with loading/error states, 30-minute weather refresh, and provider attribution.
- Reworked the contact close and added a footer with identity, requested social links, copyright, and a back-to-top link.
- Increased the electric-blue accent in both themes while preserving white/near-black surfaces.
- Removed the visible name label from the portrait and kept the portrait itself as the hero image.
- Added a “Copy profile as Markdown” button immediately above the portrait. Its candidate/project summary foregrounds real engineering evidence and includes a clearly satirical, self-interested hype note.
- Replaced hash navigation with smooth in-page scrolling that leaves the URL unchanged.
- Switched the layout to the mobile composition through 767 px, including the 575 × 767 tablet size, and increased body/content typography while tightening section spacing.
- Fixed carousel pause state: pointer clicks no longer leave it paused after the pointer exits, while hover and keyboard-focused project links still pause it.
- Added INE and Playtech experience. Removed unsupported Playtech metrics and kept INE to title and dates.
- Added dedicated Instagram and Medium creator links, including the confirmed Medium profile URL.
- Updated page metadata and removed the availability, location, and unsupported project-status claims.
- Preserved the existing `/work`, `/posts`, and `/blog` routes.

## Checks run

- Previous pass: `npm run lint`, `npm run build`, and `git diff --check` passed before this carousel/weather revision.
- Current revision: `npm run lint` and `npm run build` passed. A 12-second timeout and unavailable state are included for slow weather requests.

## Next steps

1. Inspect the page at desktop and mobile widths in both themes; refine any visual issues found.
2. Add the Capsly repository link when the owner provides it.
3. Reconfirm project descriptions and public status if any details have changed.

## Open details

- Capsly repository URL is still pending.
- No approved per-project live/archive/in-progress statuses were provided, so none are labeled.
- The public Open-Meteo endpoint is free for non-commercial usage; if this portfolio's product promotion counts as commercial use, switch to a licensed endpoint/API key. Weather data is attributed in the UI.
