---
name: roast
description: Blunt, evidence-backed roast of Vinay's single-page developer portfolio, either one component/section (Hero, Projects, About, Skills, Experience, Blogs, Contact, Navbar, Footer) or the full page, judged from how recruiters, hiring managers and clients actually read portfolios. Use when the owner says "roast", "criticise", "tear this apart", "what's wrong with the hero/projects/…", or wants an honest portfolio teardown.
---

# Roast the portfolio

Goal: the bluntness of a senior recruiter or design lead, with none of the made-up points.
Every finding must be backed by a screenshot area or a `file:line`. No evidence, no finding.

This is a **portfolio**, not a product. Its only job: make the right person (recruiter,
hiring manager, freelance client) think "interview / hire this person" fast, then
make contacting him easy. Judge everything against that job.

## 0. Pick the scope

Argument: a component name or `full`. Default `full`.

| Argument | Component file | Section id (for screenshots) |
|---|---|---|
| hero | src/components/HeroSection.tsx | home |
| projects | src/components/Projects.tsx | projects |
| about | src/components/About.tsx | about |
| skills | src/components/Skills.tsx | expertise |
| experience | src/components/Experience.tsx | experience |
| blogs | src/components/Blogs.tsx | writing |
| contact | src/components/Contact.tsx | contact |
| navbar / footer / theme | Navbar.tsx / Footer.tsx / ThemeSettings.tsx | full (shot top/bottom) |
| full | src/App.tsx + all of the above | full |

Also read what the component pulls in: `src/content/`, `src/config/`, `SectionHeader.tsx`,
`CtaButton.tsx`, `src/index.css`, `tailwind.config.js`. Copy lives in `src/content/` —
roast the words, not just the pixels.

**Component roast:** go deep on that one section, plus how it connects to the sections
before and after it (does the flow make sense, any repeated info?).
**Full roast:** the whole story in order: Hero → Projects → About → Skills → Experience →
Blogs → Contact. Is that the right order? What does a 30-second skim leave behind?

## 1. See the real page

1. Start the dev server in the background: `npm run dev -- --port 5174 --strictPort`.
   Wait until `curl -s -o /dev/null -w "%{http_code}" http://localhost:5174/` returns 200.
2. Screenshots with headless Chrome:
   `bash .claude/skills/roast/shoot.sh <section-id|full> <scratchpad-dir>`
   It writes phone light/dark (500px wide) and desktop (1440px).
   Note: framer-motion `whileInView` content may be invisible in tall full-page shots.
   If a block is blank, it is the animation, not a bug. Confirm with a section shot
   or in Chrome before calling it a finding.
3. Read every screenshot and the component code.
4. If Claude in Chrome is connected, also click through at desktop size: nav links and
   scroll spy, theme/palette switcher, project cards/links/modals, blog preview, contact
   form/links, resume download, ScrollToTop, keyboard Tab order. Functionality, not just looks.
5. Optional: `npm run build` and check the bundle size and image weights in `public/`
   (portfolio links are often opened on phones from LinkedIn).

## 2. Research: what good portfolios do (before judging)

Ground the roast in how portfolios are actually read, not taste:
- Recruiters skim a portfolio for **~30–60 seconds**. Above the fold must answer:
  *who, what role, what level, what stack, proof, how to contact*.
- **Projects are the product.** Each one needs: the problem, his role, stack, the outcome
  or number, live link + code link, a real screenshot. "A todo app built with React" with
  no outcome is a finding.
- Specific beats generic. "Passionate developer who loves to code" is filler.
  Numbers, real users, real companies and shipped links are proof.
- One clear primary CTA (hire / contact / resume). Competing CTAs dilute it.
- Personality is a plus, but never at the cost of speed or clarity.
- If unsure about a current convention, do a quick WebSearch (e.g. "developer
  portfolio best practices 2026", "what recruiters look for in a portfolio") and cite
  what you used in one line. Don't pad the roast with search results.

## 3. Roast it as these visitors (each one, separately)

Write as the visitor, first person, short and blunt. Be specific.

- **Tech recruiter, phone, from LinkedIn**: 40 seconds, not technical. Can they tell the
  role, years of experience and location/availability from the first screen? Where is the
  resume? Would they forward this?
- **Hiring manager / senior engineer, desktop**: wants proof of depth. Do the projects
  show real engineering decisions, or just screenshots? Do the GitHub links hold up?
  Any claim that sounds inflated?
- **Freelance client, non-technical**: "Can this person build my thing, and how do I
  reach him?" Is there a clear offer and contact path, and do the results show business value?
- **Fellow developer / design-minded visitor**: does the craft (type, spacing, motion,
  dark mode, palettes) say "this person cares about detail", or "template"?
- **Keyboard / screen-reader / slow-phone user**: focus states, skip link, contrast,
  reduced motion, image weight, layout shift.

## 4. Hard-rule pass

Use the `impeccable` critique lens (hierarchy, clutter, rhythm, typography, colour) and
the `ui-ux-pro-max` checks (tap targets ≥44px, focus states, contrast ≥4.5:1, labels,
`prefers-reduced-motion`, image sizes/alt). Check every theme/palette in
`ThemeSettings.tsx` if the finding is about colour. Check SEO/share basics in `index.html`:
title, meta description, Open Graph image (how the link looks when pasted into LinkedIn/WhatsApp).

## 4b. Era check: is this a 2026 portfolio or a template from 2019?

It is almost 2027. A pattern that dates the portfolio is a finding even if it works. Name
the era and propose the 2025–26 replacement.

| Dated pattern (era) | 2025–26 replacement |
|---|---|
| Typewriter "I am a Developer / Designer / Coder" loop (2017–20) | One specific headline: role + what you build + proof ("Frontend dev shipping X for Y users") |
| Skill bars / percentage circles ("React 90%") (2016–19) | Grouped stack chips, or skills shown *inside* projects |
| Giant logo wall of 30 tech icons (2019–21) | 6–10 core tools, grouped by what they're used for |
| Equal 3-column grid of identical project cards (2018–21) | 1–2 featured case studies large, the rest smaller; bento layout by importance |
| Project card = screenshot + title + "View" (2018) | Problem → role → outcome line, stack chips, live + code links |
| Vertical timeline with dots for 1–2 jobs (2018–20) | Compact role cards with impact bullets and numbers |
| "Hi, I'm X 👋" + "Hire me" + "Download CV" + socials all fighting in the hero (2020) | One primary CTA, one secondary, quiet social links |
| Particles / heavy parallax / everything fading in on scroll (2019–21) | Purposeful small motion, content visible immediately, reduced-motion respected |
| Small grey ALL-CAPS eyebrow above every heading (2016–20) | Plain sentence-case headings |
| Contact form that posts nowhere / mailto-only button (2016) | Copy-email button + one-tap links (email, LinkedIn, Cal link), with inline confirmation |
| Footer "© All rights reserved, made with ❤️" (2015) | Short footer: contact, socials, maybe "last updated" |
| Generic stock or AI avatar, unrelated hero art (2022–24) | Real photo or consistent illustrated avatar that matches the palette |

Use it like this:
- Add each era finding to the top problems with **Verdict: Change** and the era in the Problem cell.
- If three or more sections fail (full roast), say so in the verdict and propose a
  **redesign** of the page structure instead of patching block by block.
- "Modern" never means hiding the resume or contact, hurting load speed, or adding ornament.

## 4c. Repeats and what is left after a removal

- **Duplicate check.** Is the same info (stack list, tagline, contact links, "about me"
  sentences) repeated across Hero / About / Skills / Footer? Repeats close together get
  **Verdict: Remove** on the weaker copy. If two copies do different jobs, keep both and say why.
- **What is left after removing.** If a fix leaves a row or grid with one lonely item,
  propose 2–3 new homes, ranked, and pick one.
- **Phone vs desktop.** If something is fixed at one size but not the other, that is a finding.

## 4d. Spacing and gaps: is each gap justified?

The question is never "are all gaps equal?" but "does each gap say the right thing about the
two things it separates?" Equal gaps can be wrong (a thin stats strip followed by the same big
gap as a full section looks like the page ended), and unequal gaps can be right.

**If the owner points at a specific spot, start there**, measure it first and give it a
dedicated verdict before the general pass.

Measure in the browser at desktop (1440) and phone (390; if the window won't shrink, load the
page in a 390px iframe). Wait for scroll-in animations to finish before measuring (they shift
elements by ~16px). For each neighbouring pair, record the visible content edges (text, media,
bordered boxes), every divider line inside the gap, and how far the line sits from each side.

Judge every gap against these rules, and say "justified" or "not justified" with the reason:
- **Relationship:** things that belong together sit closer than things that don't. A block
  that closes a section (stats strip, CTA row, caption) stays close to that section; the big
  gap comes *after* the section's closing line, not before it.
- **Proportion:** a gap should be in scale with the blocks around it. Empty space much larger
  than a small block next to it (e.g. 129px under a 73px strip) reads as a hole, not a pause.
- **Dividers:** a line that closes a block sits as close to it as the line that opens it
  (framed band), or splits the gap evenly between two equal sections. Two lines with a hollow
  band between them is a finding.
- **Headings:** more space above a heading than between the heading and its own content.
- **Section changes vs. within-section breaks:** a new topic gets the biggest gap; sub-groups
  inside a section get clearly smaller ones. If a within-section gap rivals a section gap, flag it.
- **Limits:** cramped below ~64px between sections on phone / ~96px on desktop; check the same
  gap on both sizes, since it can be right on one and wrong on the other.

Report a table: `Between | Desktop px | Phone px | Justified? | Why`, then fix lines naming the
exact class or rule (e.g. `HeroSection.tsx:50 pb-20 → pb-6`).

## 5. Verify, then cut

Check each candidate against the code and screenshots. Drop anything generic, already
handled or not provable. Say how many you dropped and why, in one line.

## 6. Output (this exact shape)

1. **Verdict in one line**: the harshest true sentence about the section or page.
2. **The 30-second test** (full roast, or a hero/projects roast): what a recruiter
   remembers after a skim, in 3 bullets. Then what they *should* remember.
3. **Top problems, ranked by harm** (the 7–10 worst; for a small component it may be fewer). Table:
   `# | Problem | Who it hurts | Evidence (screenshot / file:line) | Verdict: Remove / Change / Keep | Fix (1 line) | Effort S/M/L`
   A Remove fix also names where the item moves to.
4. **Copy rewrites**: for each weak headline, tagline or project blurb, give the
   current text → a sharper rewrite. Only use facts that exist in the repo; mark
   `[add number]` where a real metric is missing. Never invent achievements.
5. **Also found** (no limit): every other verified finding, one line each:
   `problem · evidence · fix`.
6. **What already works, keep it** (max 4 bullets).
7. **Dropped points**: one line.
8. **Suggested order of work**: 3–5 steps, highest hiring impact first.

Do not change code during a roast. Ask the owner which fixes to make.
Stop the dev server you started when done.
