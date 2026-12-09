# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: executive hiring leaders.** CEOs, CPOs, founders and executive recruiters evaluating a VP or Head-level product and design leader. They usually arrive with a name already in hand, from LinkedIn, a referral or an introduction, and they are checking whether the person behind it can run a product experience organization. They read quickly, look for outcomes and scope, and judge the site itself as a sample of the work.

**Secondary audiences already served by the site:**

- Designers considering Design Career Catalyst on Maven, and mentees.
- Conference organizers and podcast hosts.
- Listeners of the Bounce podcast.
- People curious about Course Code and the AI operating model behind it.

Secondary audiences keep their pages and links. They do not set priorities when they conflict with the primary visitor.

## Product Purpose

molliecox.com is the personal portfolio of Mollie Cox, a product and design leader. It presents twenty years of leadership through case studies with measured outcomes, an AI operating model, teaching and mentoring work, and a career history.

Success is a direct email conversation. A visit has worked when an executive hiring leader uses the Contact link to start a conversation about a role, project or opportunity.

## Positioning

Two things are true at once, and the site holds them together:

- **Operating-model leader.** Mollie Cox builds the system a product organization runs on, not only its output: product development lifecycle, design system, customer signal program, org design. Currently Sr. Director of Product Experience at Branch, leading about 15 people.
- **AI in the work.** At Branch, designers ship production code and AI is named in each phase of the product development lifecycle. Course Code is an AI build experiment from 2026, a live consumer product shipped solo with AI. It supports the leadership story and never leads it. The site does not use "founder" as a title.

The claim a neighboring portfolio could not truthfully copy is the pairing: executive-scale organizational leadership, with first-hand AI build experience behind it. The site reads as a VP-level leader throughout and matches the resume on every fact.

## Operating Context

- Visitors arrive from LinkedIn, referrals, introductions, podcast and speaking links. Shared links unfurl through the Open Graph image and description.
- The site is read on both desktop and phone. Case study pages are long-form.
- Navigation: Work, AI, Teaching, About, Bounce (external), Contact (email link).
- Outbound destinations: LinkedIn, Course Code, Design Career Catalyst on Maven, Bounce on Spotify, Apple and YouTube.
- Google Analytics is installed.

## Capabilities and Constraints

**Pages**

- Home: hero, four showcase case studies, three operating-model case studies, Course Code feature, Bounce with links on to speaking and teaching, About preview, contact.
- Case studies under `/work`: Auxin design system, Course Code, Branch repositioning, Linear migration, PDLC redesign, PX org strategy, Inner Circle.
- `/ai`: the AI operating model.
- `/teaching`: teaching and mentoring.
- `/about`: leadership threads, four convictions, career history, testimonials.

**Technical**

- Astro 4 with Tailwind 3, hybrid output on the Cloudflare adapter, deployed as a Cloudflare Worker. Netlify builds deploy previews on pull requests.
- Fonts load from Adobe Fonts, Fontshare and Google Fonts.
- The README still describes a Vercel and GoDaddy deployment and lists skeleton case studies. It is out of date against the code.

**Binding constraints, confirmed by the owner**

- **No job-seeking language.** The site never says or implies an active job search. Mollie Cox is currently employed. The site invites a conversation; it does not apply for a job.
- **Branch confidentiality.** Branch case studies show only what is already approved to share. No new internal details, screenshots or customer names are added without the owner's approval.

**Open decisions**

- Whether the current brand identity is binding for future work. The owner did not make it binding during init.
- Accessibility target. No standard has been set.
- Resume PDF. The README plans one; none exists in `public/`.

## Brand Commitments

- **Name:** Mollie Cox.
- **Voice, as it exists on the site:** first person, direct, declarative, short sentences. Convictions stated plainly. Outcomes before adjectives.
- **Stated line:** "Great product is how a company keeps its promises." The earlier line, "Great design is a moral imperative," now sits among the convictions on About.
- **Existing identity in the code:** a cream, ink, orange and purple palette, New Spirit, Satoshi and JetBrains Mono, and an orange period after the name and headlines. This is recorded as what exists, not as a rule. See Open decisions.

## Evidence on Hand

**Case studies with outcomes** in `src/pages/work/`

| Case study | Headline figure on the site |
|---|---|
| Auxin design system (Branch) | 94% component adoption |
| Course Code | 5.2K active users in 30 days (PostHog's count, includes people without an account), 18K+ courses indexed, 100% organic growth, +96% month over month |
| Branch repositioning | ~$1M three-year renewal ($300K+ a year) |
| Linear migration (Branch) | 2.7× issues created per engineer, per week |
| PDLC redesign (Branch) | Four-phase lifecycle |
| PX org strategy (Branch) | Six pillars |
| Inner Circle (Branch) | 8 roadmap items influenced, 7 enterprise accounts, 4 verticals |

**Career and scope:** 20 years in product and design leadership, about 15-person organization at Branch, design team grown from 6 to 20 at Fleetio, 8 companies, 116 designers mentored, 17K+ LinkedIn community. Career history lives in `src/pages/about.astro`.

**Testimonials:** named quotes from former reports and mentees in `src/pages/about.astro` and `src/pages/teaching.astro`.

**Teaching and speaking:** adjunct at the University of Nebraska, Lincoln since 2013. Design Career Catalyst on Maven. ADPList mentoring. Convey UX, LWT Summit, NebraskaCode. Bounce podcast co-host with Claire Flowers.

**Assets** in `public/`

- `portrait.png`, `og-image.png`, `favicon.svg`
- `auxin/`: before and after product screenshots, light and dark system sheets
- `coursecode/`: four product screenshots and `fox.svg`
- `pdlc/`: three workshop step images

**Absences that future work must not fabricate**

- No client or employer logos.
- No press coverage or awards.
- No resume PDF.
- No imagery for the Linear migration, Branch repositioning, PX org strategy or Inner Circle case studies.
- No testimonials from executives or hiring leaders. Existing quotes come from reports and mentees.
- No metrics beyond those already published on the site. New figures come from the owner.

## Product Principles

1. **The work is the argument.** The primary visitor is deciding whether this person can lead at executive scale. Outcomes, scope and method carry that case. Description of self does not.
2. **Invite a conversation, never apply.** The site reads as the home of someone doing the work now. Nothing signals a search.
3. **Contact is always one step away.** Success is an email conversation, so the path to it stays short and visible from every page.
4. **Share only what is cleared.** Branch material stays within what is already approved. When in doubt, ask the owner before adding detail.
5. **Hold both halves together.** Organizational leadership and the AI-native founder story strengthen each other. Neither is presented as a side project.
