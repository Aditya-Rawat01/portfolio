# Portfolio Redesign Brief — Aditya Rawat

> **For the implementation agent:** Treat this document as the creative and product brief. Make deliberate design decisions within these constraints. Do not replace the owner's identity with generic portfolio language or invent experience, metrics, project details, testimonials, or achievements.

## 1. Project goal

Redesign the existing personal portfolio at **ardev.in** into a premium, polished engineering portfolio that communicates:

- **Engineer**
- **Builder**
- **Creator**

The intended first impression is **confidence and curiosity**. A visitor—especially an engineering lead, hiring manager, or potential collaborator—should feel that Aditya is someone who can investigate unfamiliar problems, learn what is needed, build useful things, and ship.

The site should feel like it belongs to a thoughtful, capable engineer whom someone would want on their team. It must not look like a designer portfolio, a generic developer template, or an AI-generated landing page.

The phrase **“I figure shit out.”** is an approved candidate for the central identity/tagline. Use it confidently but do not make the entire site revolve around profanity. Keep the rest of the copy professional, direct, human, and specific.

A supporting personal line is:

> I learn, I explain, I build, I ship.

This captures the relationship between engineering, building, and creating.

## 2. Design direction — decisions already made

These decisions are settled. Do not reopen them unless implementation reveals a genuine issue.

| Area | Decision |
|---|---|
| Overall feel | Premium, slick, stylish, technically credible |
| First impression | Confidence + curiosity |
| Theme | Light by default; dark mode as a true inverted counterpart |
| Light background | Clean white, not warm ivory |
| Dark background | Near-black / black, not purple-tinted |
| Accent | Restrained electric blue, starting point `#356AE6` |
| Layout | Structured, disciplined grid; consistent alignment |
| Typography | Plus Jakarta Sans for interface/display + Geist Mono sparingly for technical metadata |
| Navigation | Minimal top navigation |
| Hero | Left-side introduction + compact contextual panel on the right |
| Projects | Compact project grid; show all four projects on the homepage |
| Profile photo | Yes; use a real photo supplied by the owner |
| Creator content | Dedicated, separate section |
| Animation | Subtle, polished, purposeful; no animation overload |

### 2.1 Visual principles

- Make the site feel carefully composed, not decorated.
- Use a consistent grid, spacing scale, readable line lengths, and strong alignment.
- Use typography, hierarchy, contrast, and precise spacing to create polish.
- Prefer clean surfaces, fine borders, restrained shadows, and subtle interaction states.
- Use electric blue as an accent for links, focus states, selected states, and a small number of meaningful highlights. Do not paint every button and badge blue.
- Use white and near-black as the primary surfaces. Avoid drifting into warm beige/ivory.
- The dark theme should be a deliberate inversion of the light theme, not a separate visual concept.
- Keep border radii controlled and consistent. Avoid making every element a pill or oversized rounded card.
- Maintain enough whitespace for the content to breathe without making the page feel empty.
- Make the design feel like a modern engineer's personal website, not a design studio or agency portfolio.

### 2.2 Explicitly avoid

Do **not** use:
- Forced terminal aesthetics or fake terminal windows.
- Decorative code snippets that do not communicate real work.
- Fake system status indicators, fake uptime, fake metrics, or fake dashboards.
- Random gradients, purple glows, neon effects, glassmorphism, or floating blobs.
- Random 3D objects, AI-generated illustrations, or stock “developer at laptop” imagery.
- Oversized typography as the main design trick.
- Excessive brutalism, editorial asymmetry, or a designer/creative-studio visual identity.
- Excessive scroll animations, parallax, cursor-following effects, or motion for its own sake.
- Technology-logo marquees as a substitute for demonstrating engineering ability.
- Confetti or novelty interactions that distract from the work.
- Generic copy such as “passionate developer”, “crafting digital experiences”, “pixel-perfect solutions”, or “turning ideas into reality” unless rewritten into something concrete and personal.

## 3. Identity and positioning

### Name
Aditya Rawat

### Identity line
**Engineer · Builder · Creator**

### Main tagline
**I figure shit out.**

### Supporting line
**I learn, I explain, I build, I ship.**

### Positioning
Aditya is an engineer who enjoys understanding how systems work, building useful products, exploring unfamiliar technologies, and sharing what he learns.

The portfolio must show these three sides without making them compete:

1. **Engineer:** Technical understanding, engineering experience, systems, implementation, and problem-solving.
2. **Builder:** Products and projects taken beyond tutorials into working software.
3. **Creator:** Technical explainers, Instagram reels, writing, and sharing learning publicly.

Do not position Aditya as a designer. Do not imply seniority or expertise that has not been earned. The site should communicate confidence through evidence, not inflated claims.

## 4. Homepage information architecture

Use this order as the starting structure. The exact layout and section transitions may be refined, but preserve the narrative.

1. Minimal navigation
2. Hero / introduction
3. Selected projects
4. Experience
5. Creator / content
6. Currently exploring / now
7. Contact and footer

Keep the homepage focused. Do not add sections just to make the page longer.

## 5. Navigation

Use a minimal top navigation.

Suggested links:
- Home
- Work
- Experience
- Creator
- Contact

Include:
- Theme toggle (light/dark)
- A restrained identity/wordmark such as “Aditya Rawat” or “AR”
- Mobile navigation that is accessible and easy to use

Avoid:
- Confetti
- Large social icon clusters in the navigation
- Too many navigation items
- A permanently visible availability badge unless the owner confirms the status is accurate and wants it displayed

Navigation should feel quiet and dependable. It should not compete with the hero.

## 6. Hero section

### Composition
Use a structured two-column composition on desktop:
- **Left:** name, tagline, identity line, short introduction, and primary links.
- **Right:** a real profile photograph plus a compact contextual panel.

On mobile, stack the content naturally. Do not shrink the hero into a cramped two-column layout.

### Content direction

Suggested copy to refine:

**Aditya Rawat**  
**I figure shit out.**  
Engineer · Builder · Creator

“I like understanding how things work, building useful products, and sharing what I learn along the way.”

Supporting line:
“I learn, I explain, I build, I ship.”

Keep the introduction concise. Avoid repeating the same claim in multiple sentences.

### Right-side contextual panel

This is a compact information panel, not a fake dashboard. It may show:
- Based in New Delhi, India (only if the owner still wants location shown)
- Current role: Software Engineer Intern at INE
- Building: Capsly and other independent projects (only if still current)
- Creating: technical explainers at `@adityadevlabs`

Do not fabricate “currently building” status, availability, location, or other live status. Keep information static and verified unless there is a real data source.

### Profile photograph

The owner wants a photograph in the hero.
- Use a real photo provided by the owner.
- Do not generate a substitute portrait.
- Do not use a random stock portrait.
- Keep the treatment natural and understated.
- Avoid circular avatar clichés unless the chosen composition clearly benefits from it.
- If no suitable photo is available during implementation, create a graceful placeholder space and ask for the asset; do not invent one.

### Hero links

Use clear text links or restrained buttons for:
- View selected work
- GitHub
- LinkedIn
- Instagram (`@adityadevlabs`)
- Email

Only show links whose destinations are verified in the repository or supplied by the owner.

## 7. Projects section

Show all four projects on the homepage in a compact, consistent grid.

Projects to include:
1. Capsly
2. Koala
3. Echo
4. Vrosin / AI coding agent

The cards should be compact but substantive. Each card should make it easy to understand:
- What the project is
- What problem or need it addresses
- What Aditya built or contributed
- Relevant technologies, where useful
- Whether there is a live demo, repository, or case-study page

Avoid huge image cards that push all meaningful content below the fold. Use screenshots or product media as evidence, not decoration. Keep image ratios consistent and crop carefully.

### Existing project records found in the supplied repository ZIP

These are the current repository records, not automatically approved final copy. Verify them before publishing.

**Koala: Self-Hosted Observability Tool**
- Current description says it monitors HTTP/HTTPS and WebSocket endpoints.
- Mentions real-time streaming via Server-Sent Events (SSE), rolling metrics aggregation, failure detection, and SMTP alerting.
- Existing repository link: `https://github.com/Aditya-Rawat01/koala-self-deployed`
- Existing media URL is a Cloudinary video URL in `content/projects.ts`.
- Existing image: `public/koala.png`

**Echo: Weekly Tech News**
- Current description says it aggregates, classifies, deduplicates, and ranks tech news using vector similarity search.
- Mentions periodic RSS collection and semantic enrichment.
- Existing live URL: `https://echo.ardev.in/`
- Existing repository link: `https://github.com/Aditya-Rawat01/weekly-tech-review-pipeline`
- Existing image: `public/echo.png`

**NextJs Agent**
- Current description says it is an orchestrator/worker AI agent framework for Next.js development, implemented in Python.
- Mentions autonomous task execution, context compaction, multi-provider LLM support, and a persistent CLI for long-running development sessions.
- Existing repository link: `https://github.com/aditya-devlabs/An-Agent-Journey/tree/main/next-agent`
- Existing media URL is a Cloudinary video URL in `content/projects.ts`.
- Existing image: `public/next-agent.png`

**Capsly**
- The owner explicitly wants Capsly included and it is an important product.
- Capsly is absent from the current `content/projects.ts` and no Capsly image was found in the supplied ZIP.
- Do not invent its project description, metrics, features, or URLs. Ask the owner for a current summary and media/links if they are not available elsewhere in the repository or supplied context.
- Do not silently omit Capsly simply because the current data file lacks it.

### Project presentation requirements

- Use the same visual structure across all four cards.
- Make the project name, short purpose, and role/contribution immediately scannable.
- Use concise descriptions; put deeper technical details on a project detail page or expanded view only if useful.
- Include a clear repository/demo link when verified.
- Do not invent project metrics, user counts, performance improvements, or production claims.
- Do not claim that a project is “production-grade” unless the owner confirms the wording is accurate.
- Make it obvious which projects are live, archived, experiments, or in progress only when that status is confirmed.

## 8. Experience section

Show experience in reverse chronological order.

### INE
- Organization: INE
- Role: Software Engineer Intern
- Dates: November 2026 – Present
- The owner has just started this role.
- Work is expected to span multiple areas (frontend, backend, DevOps, and other engineering work), but the owner has explicitly asked not to mention the current cloud-learning/onboarding exposure or list S3, SQS, Lambda, CloudWatch, etc.
- Do not invent responsibilities, shipped work, achievements, or impact.
- Until there are verified contributions to describe, show organization, title, and dates only, or use a neutral one-line description such as “Working across engineering disciplines.” Confirm before using even that description.

### Playtech Services
- Organization: Playtech Services Pvt. Ltd.
- Role in current repository: Full Stack Development Intern
- Dates: May 2025 – July 2025
- Current repository description says Aditya worked on the Zapu checkout system and internal Admin Dashboard, with Next.js/TypeScript frontend integration to a legacy Java/MongoDB backend.
- The existing description also claims 500+ daily transactions and a 40% performance improvement. Do not publish these numbers until the owner verifies them.
- Prefer a concise, factual description of the actual contribution. Do not overstate ownership or scope.

### Experience design
- Use a clean timeline or structured list.
- Organization, role, and dates should be immediately scannable.
- Give each role enough room for meaningful details without turning the section into a résumé dump.
- Do not use fake company logos. Use official logos only if the owner supplies them or they can be verified and used appropriately.

## 9. Creator section — separate section

The owner explicitly wants creator content to have its own dedicated section, not be merged into the projects or hidden in the footer.

### Creator identity
- Instagram handle: `@adityadevlabs`
- Content themes: technical explainers, AWS, backend, AI, and developer concepts.
- Creative philosophy: “I learn, I explain, I ship” / learn, explain, build, ship.

### Purpose
Show that Aditya does not only build and learn privately; he also communicates technical ideas and shares his learning process.

### Content presentation
Required elements:
- A short introduction to the creator side.
- A direct link to Instagram: `@adityadevlabs`.
- A direct link to the owner's Medium profile: `https://medium.com/@adityarawatdev`.
- A clear distinction between short-form explainers on Instagram and longer-form technical writing on Medium.

The owner currently has two Medium posts and intends to publish more. This is sufficient to link to the Medium profile; do not require individual article links, reel links, or thumbnails for the initial version.

Optional future enhancement:
- A small, curated selection of actual reels or articles, only if the owner later chooses to showcase individual pieces.

Do not fabricate reel titles, view counts, engagement metrics, thumbnails, or post URLs. Ask the owner for actual Instagram content links or use only content already verified in the project data.

Do not embed a large social feed if it harms performance or makes the portfolio feel like an influencer landing page. Keep this section visually consistent with the rest of the site.

## 10. Currently exploring / Now section

A small section can communicate curiosity and current direction.

Use it only if the owner can provide current, accurate items. Potential categories:
- Building
- Learning
- Exploring
- Writing / creating

Do not fill it with a generic technology cloud or an unverified list of fashionable tools. Avoid turning it into a skills section with dozens of logos.

This section should be easy for the owner to update in a content file.

## 11. Contact and footer

Keep the closing section confident, direct, and human.

Potential copy:
“Have something interesting in mind? Let's talk.”

Include verified destinations:
- Email: `adityarawatmain@gmail.com` (from current repository; confirm still valid)
- GitHub: `https://github.com/Aditya-Rawat01`
- LinkedIn: `https://www.linkedin.com/in/aditya-rawat-qwerty/`
- Instagram: `https://www.instagram.com/adityadevlabs/` (confirm exact profile URL)
- X: `https://x.com/_adityarwt`

Avoid a complicated contact form unless there is a real need. Clear links are sufficient.

## 12. Writing and content tone

The voice should be:
- Direct
- Confident
- Curious
- Clear
- Human
- Technically grounded
- Occasionally playful, but never performative

Avoid:
- Corporate jargon
- Inflated claims
- Generic “passionate developer” introductions
- Excessive first-person repetition
- Fake humility
- Overly sales-oriented copy
- Profanity in every section; the main tagline is enough if retained

Prefer concrete verbs: built, shipped, integrated, automated, designed, investigated, learned, explained.

When facts are missing, leave a clear TODO for the owner rather than filling the gap with invented copy.

## 13. Existing codebase and implementation constraints

The supplied ZIP contains a Next.js portfolio project.

### Stack observed in the ZIP
- Next.js `15.4.10`
- React `19.1.0`
- TypeScript
- Tailwind CSS `4`
- `lucide-react`
- `@vercel/analytics`

### Existing structure observed
- `app/`
  - `page.tsx`
  - `layout.tsx`
  - `globals.css`
  - `work/page.tsx`
  - `posts/page.tsx`
  - `blog/page.tsx`
- `components/layout/NavHeader.tsx`
- `components/sections/`
  - `Hero.tsx`
  - `ProjectsSection.tsx`
  - `BlogSection.tsx`
  - `ContactSection.tsx`
- `components/shared/`
- `components/theme/`
- `content/`
  - `profile.ts`
  - `projects.ts`
  - `experience.ts`
  - `blog.ts`
  - `socials.ts`
  - `tech.ts`
- `types/content.ts`
- `public/`
  - `koala.png`
  - `echo.png`
  - `next-agent.png`
  - `og.png`

### Implementation guidance
- Inspect the actual repository before changing code. This brief is based on the ZIP supplied during planning; the agent should verify the working tree and current branch.
- Preserve the existing Next.js/React/TypeScript architecture unless there is a concrete technical reason to change it.
- Keep content data-driven where appropriate, using the existing `content/` files or a better small, maintainable structure.
- Avoid adding dependencies for effects that can be achieved with CSS or existing packages.
- Do not add a component library solely for convenience.
- Keep components cohesive and avoid creating one giant page component.
- Use semantic HTML and accessible controls.
- Respect reduced-motion preferences.
- Ensure theme selection persists and does not flash the wrong theme on load.
- Avoid hydration mismatches.
- Keep images optimized with Next.js image handling where appropriate.
- Use meaningful alt text; decorative images should have empty alt text.
- Maintain metadata, Open Graph, and social preview quality.
- Preserve Vercel Analytics unless there is a reason to remove it.
- Check the current `lint` script before relying on it; the existing `package.json` uses `next lint`, which may need updating for the installed Next.js version.
- Do not break existing `/work`, `/posts`, or `/blog` routes without an intentional replacement plan.
- If a dedicated case-study page is introduced, ensure the navigation and project links are coherent.

## 14. Responsive behavior

Design mobile deliberately; do not merely stack desktop components.

Requirements:
- The navigation must remain usable on narrow screens.
- Hero content should stack cleanly with the photo placed intentionally.
- Project cards should become a readable single-column layout on small screens.
- Experience entries must remain easy to scan without horizontal overflow.
- Creator content should use appropriately sized thumbnails and readable text.
- No horizontal scrolling at common mobile widths.
- Touch targets should be comfortably sized.
- Ensure text does not become excessively large or cramped.
- Check both light and dark themes on mobile.

## 15. Motion and interaction

Motion should make the interface feel polished, not animated for attention.

Allowed:
- Short, subtle hover transitions.
- Clear focus and active states.
- Small opacity/transform transitions where they clarify interaction.
- Gentle section entrance effects only if they are restrained and respect reduced motion.
- Theme transition, provided it does not cause flashing or accessibility issues.

Avoid:
- Scroll-jacking
- Large parallax effects
- Constantly moving marquees
- Cursor trails
- Fake loading sequences
- Unnecessary counters
- Animation on every element

All interactive elements must work with keyboard and touch. Do not rely on hover alone to reveal essential information.

## 16. Accessibility, performance, and quality

Acceptance requirements:
- Semantic heading hierarchy.
- Keyboard-accessible navigation and controls.
- Visible focus states.
- Sufficient color contrast in both themes.
- Reduced-motion support.
- Descriptive link labels and image alt text.
- No horizontal overflow.
- No console errors.
- No broken links or missing images.
- No layout shift caused by un-sized images.
- Optimized fonts and images.
- Fast initial rendering.
- Correct metadata and social preview.
- No invented facts or fake metrics.
- Consistent spacing, typography, borders, and interaction states.

## 17. Suggested implementation sequence

Do not attempt a rushed all-at-once redesign without review checkpoints.

1. Audit the current repository and identify components/assets that can be reused.
2. Establish tokens: colors, typography, spacing, widths, radii, borders, shadows, and motion.
3. Implement the navigation and theme behavior.
4. Implement the hero, including the real-photo slot and contextual panel.
5. Implement the four-project grid.
6. Implement experience with INE and Playtech.
7. Implement the dedicated creator section.
8. Implement the Now/exploring section only after its content is confirmed.
9. Implement contact/footer.
10. Refine responsive behavior and accessibility.
11. Verify all links, images, metadata, and theme behavior.
12. Run lint/type checks/build and fix issues.
13. Capture desktop and mobile screenshots in both themes for review.

At each major checkpoint, show the owner screenshots and explain the important design decisions. Do not silently make major creative changes that conflict with this brief.

## 18. Open items — ask the owner, do not invent

The following information/assets are still needed:

- [x] Real profile photograph supplied in conversation; use the uploaded monochrome photo.
- [ ] Final Capsly description, current feature summary, demo/repository links, and screenshot/media.
- [ ] Confirmation of which Koala/Echo/agent details and metrics are accurate and public.
- [x] Remove the unsupported Playtech numerical claims (500+ daily transactions and 40% performance improvement) entirely. Do not replace them with invented metrics.
- [ ] Verified project status (live, in progress, archived) for each project.
- [x] Medium profile confirmed by the owner: `https://medium.com/@adityarawatdev`.
- [ ] Actual Instagram reel/post URLs and approved thumbnails are **not required** for the initial Creator section; only the Instagram profile link is needed. Request individual content links/thumbnails only if the owner later wants selected posts showcased.
- [ ] Whether the current email and social profile URLs are still correct.
- [ ] Whether New Delhi, India should appear publicly.
- [ ] Whether to show an availability label.
- [ ] Current “Now / Exploring” items, if this section is retained.
- [ ] Any public-safe INE description once there is actual work to describe.

## 19. Definition of done

The redesign is complete when:

- The site clearly communicates **Engineer · Builder · Creator**.
- The first screen communicates confidence and curiosity without looking loud or gimmicky.
- The visual system is clean, structured, premium, and consistent.
- Light mode is the primary experience and dark mode is a polished inversion.
- The four projects are represented accurately and attractively.
- Experience includes INE (Nov 2026–Present) and Playtech (May–Jul 2025), without invented achievements.
- Creator content has a distinct, intentional place.
- The site feels personal and credible, not like a generic AI-generated template.
- Desktop and mobile both feel deliberately designed.
- All interactions, links, themes, and accessibility basics work.
- The implementation passes the project's available checks and builds successfully.

**Final instruction:** Build a portfolio that makes the work and the person speak for themselves. Premium does not mean flashy. Confidence does not mean exaggeration. Curiosity does not mean visual noise.