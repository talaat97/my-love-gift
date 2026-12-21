# Sarwat Gift Website — UI Redesign & Frontend Enhancement Plan

**Document status:** Proposed — awaiting approval before implementation  
**Project root:** `D:\\freelance-flutter-projects\\sarwat_gift`  
**Current branch at planning time:** `fix/gift-personalization-localization`  
**Proposed implementation branch:** `feature/gift-website-ui-redesign`  
**Architecture:** Existing HTML, CSS and vanilla JavaScript (no framework migration)

---

## 1. Project understanding

Sarwat Gift is a personalized digital memory / gift website. Its value is the emotional experience: a recipient opens a personal story containing photos, videos, music, letters, scrapbook memories, and surprises.

The redesign must make the experience feel more polished, cohesive, responsive and delightful without turning it into a generic landing page or losing its scrapbook identity.

The current project already includes:
- A hero / introduction section.
- Scrapbook-style memory presentation.
- Photo pile / draggable memories.
- A timeline / story section.
- Surprise and letter interactions.
- Background music and a vinyl-style player.
- Personalizable recipient content and images.
- English and Arabic localization, including RTL direction.
- Local assets and existing interaction logic.

These are existing capabilities to audit and preserve, not features to remove or casually rewrite.

## 2. Goals

1. Establish a consistent, premium visual design across the whole experience.
2. Improve the first impression and storytelling flow.
3. Make every section work well on mobile, tablet and desktop.
4. Improve gallery navigation, image viewing and touch interactions.
5. Add polished, purposeful motion while respecting reduced-motion preferences.
6. Preserve recipient-name, image, text, date and other content customization.
7. Ensure Arabic translation and RTL layout are complete and visually correct.
8. Keep the site lightweight, easy to run locally, easy to maintain, and deployable directly to Netlify as static files.
9. Avoid regressions in music, navigation, scrapbook, timeline, letters and surprises.

## 3. Non-goals and constraints

- Do not migrate the project to React, Next.js, Vue or another framework.
- Do not replace the current design identity with a generic template.
- Do not delete existing sections or interactions without explicit approval.
- Do not overwrite or discard uncommitted user changes.
- Do not replace, rename or remove personal photos, videos or music without approval.
- Keep this project as a static gift website hosted on Netlify. Do not introduce a backend, database, API, server-side runtime, authentication, admin dashboard, CMS or build pipeline.
- Do not promise forced autoplay with sound: modern browsers commonly block audible autoplay until the visitor interacts. Attempt playback gracefully, retain a clear play control, and never make the experience unusable when autoplay is blocked.
- Keep dependencies limited to capabilities that materially improve the result.

## 4. Design direction

**Visual concept:** Premium digital scrapbook / editorial memory journal.

Design characteristics:
- Warm paper / cream surfaces with restrained blush and romantic accent colors.
- Clear typographic hierarchy, readable body text and expressive headings.
- Consistent spacing, alignment, radii, borders, shadows and image treatments.
- Intentional use of polaroid, paper, tape and handwritten details rather than decoration everywhere.
- Strong photo presentation with generous breathing room.
- Subtle transitions and scroll reveals; avoid excessive motion and visual clutter.
- Consistent navigation and section headings.
- Responsive compositions that are deliberately designed for touch screens, not merely squeezed desktop layouts.

The exact palette, font pairing and component styling will be confirmed during the UI audit and implementation. Existing content and personal assets remain the source of truth.

## 5. Proposed frontend tools

| Tool | Intended responsibility | Adoption rule |
|---|---|---|
| GSAP | Sequenced entrances, scroll reveals and selected storytelling animations | Use only where CSS is insufficient; keep animations restrained |
| Swiper | Touch-friendly photo / scrapbook slides where a carousel improves usability | Use selectively; do not turn every section into a slider |
| PhotoSwipe | Accessible image lightbox, zoom and mobile image navigation | Use for the main photo viewing experience if compatible with current markup |
| CSS custom properties | Shared colors, spacing, typography, radii and motion tokens | Core design-system foundation |
| Vanilla JavaScript | Personalization, localization and existing interactions | Retain existing architecture |

Before adding packages or CDN references, verify current versions, license, browser support, loading strategy and compatibility with the site's current no-build setup. Prefer pinned versions over floating `latest` URLs. Avoid loading a library if a small native implementation already does the job well.

## 6. Work phases

### Phase 0 — Baseline and safe Git setup

- Inspect the complete repository, including all HTML, CSS, JavaScript, configuration, assets and documentation.
- Review the current rendered website at desktop and mobile sizes.
- Record all existing sections, controls, interactions, content keys and asset references.
- Check the current branch, working tree and recent commits.
- Preserve all existing modifications and untracked files.
- Do not stash, reset, clean, checkout over, or commit the user's existing work.
- Create the implementation branch only after confirming a safe branch point and preserving the current work. If the working tree makes branching unsafe, stop and ask before changing Git state.
- Capture a baseline checklist and note existing bugs separately from redesign regressions.

**Deliverable:** Baseline audit and safe implementation branch.

### Phase 1 — UI architecture and design foundation

- Reformat and organize the existing source without changing behavior.
- Separate styles into clearly labeled sections or maintainable files if this can be done without breaking paths.
- Organize JavaScript by responsibility while preserving current entry points and script load order.
- Define CSS variables for colors, typography, spacing, sizing, shadows, borders and motion.
- Establish reusable patterns for buttons, section headings, cards, image frames, navigation and overlays.
- Review semantic HTML, heading order, landmarks, accessible names and keyboard focus.
- Document where recipient content, images, timeline entries and translations are configured.

**Deliverable:** Maintainable foundation with behavior unchanged.

### Phase 2 — Main visual redesign

Redesign incrementally, validating after each section:

1. **Navigation:** clear hierarchy, responsive menu behavior, active/hover/focus states.
2. **Hero:** stronger composition, recipient-focused message, balanced typography and image placement.
3. **Scrapbook:** clearer page layout, consistent photo sizing and more polished page transitions.
4. **Photo pile:** controlled overlap, intuitive dragging, touch support and no accidental page scrolling.
5. **Timeline:** readable chronological storytelling, consistent date/content layout and responsive alignment.
6. **Letters and surprises:** refined envelope, reveal and scratch interactions with clear affordances.
7. **Video memories:** consistent thumbnails, playback controls and mobile sizing.
8. **Music player:** cohesive vinyl/player styling, visible playback state and reliable manual controls.
9. **Footer / closing section:** memorable ending and clear navigation back through the experience.

**Deliverable:** Cohesive redesigned experience with all original sections retained.

### Phase 3 — Motion and gallery interactions

- Add GSAP only to selected high-value sequences: hero entrance, section reveals and scrapbook storytelling.
- Avoid animation that delays access to content or causes layout shifts.
- Respect `prefers-reduced-motion`; provide a reduced-motion experience.
- Integrate Swiper only for galleries or page navigation where swipe is genuinely useful.
- Integrate PhotoSwipe for full-size photo viewing, zoom and touch navigation if the existing gallery structure supports it.
- Preserve image order, captions, alt text and original asset references.
- Ensure overlays close reliably with close controls, Escape and appropriate focus handling.
- Provide graceful fallbacks if a library fails to load.

**Deliverable:** Polished motion and gallery experience without interaction regressions.

### Phase 4 — Responsive design and Arabic RTL

Test and refine:
- Small phones (320–375 px), typical phones (390–430 px), tablets and desktop.
- Portrait and landscape orientations.
- Navigation, buttons, photo dragging, galleries, letters, video and music controls using touch.
- Text wrapping, long recipient names, large/small photos and missing optional content.
- Arabic translations for every visible label and message.
- Correct RTL direction, alignment, icon placement, navigation order and mixed Arabic/Latin content.
- No horizontal overflow, clipped controls or unreadable text.
- Ensure layout direction changes do not reverse media order or animation behavior unexpectedly.

**Deliverable:** Consistent English and Arabic experiences across target screen sizes.

### Phase 5 — Personalization and content verification

Verify that the existing content configuration supports:
- Arbitrary recipient names (not hardcoded to one person).
- Replacing, adding, removing and reordering photos through the documented content configuration.
- Updating video and music asset references.
- Editing timeline dates, titles, descriptions and letter content.
- Optional content being absent without breaking the layout.
- Safe handling of special characters and Arabic text.
- A clear README explaining exactly where and how to customize the gift.

Do not build an admin dashboard or CMS unless separately requested.

**Deliverable:** Reliable customization workflow and updated documentation.

### Phase 6 — QA, performance and Netlify release readiness

Functional regression checklist:
- All navigation links reach the correct sections.
- Recipient name and personalized text render correctly.
- Photo and video assets load; image viewing and gallery navigation work.
- Scrapbook and photo-pile interactions work with mouse and touch.
- Timeline and surprise interactions work.
- Music can be started, paused and resumed; blocked autoplay is handled gracefully.
- Language switching updates all text and direction without reloading into a broken state.
- No console errors, missing assets or broken links.

Quality checks:
- Responsive viewport checks and real-device smoke testing.
- Keyboard navigation and visible focus.
- Reduced-motion behavior.
- Contrast and readable typography.
- Image dimensions, lazy loading where appropriate, and avoidance of unnecessary layout shifts.
- Reasonable initial load and no unnecessary large dependencies.
- Verify local run instructions from a clean browser session.
- Verify the static site deploys to Netlify without a build command or publish-directory mismatch.
- Configure the Netlify site to publish the repository root (where index.html lives).
- Verify all local image, video, audio, CSS and JavaScript paths work on the deployed HTTPS URL.
- Confirm the site has no runtime dependency on a local development server, database, API or secret environment variable.
- Add only the minimal Netlify configuration/headers if a demonstrated need exists; do not add infrastructure speculatively.

**Deliverable:** QA report, known-issues list, implementation summary and a verified static Netlify deployment path.

## 7. Acceptance criteria

The redesign is complete only when all of the following are true:

- [ ] Existing sections and core interactions are preserved.
- [ ] Visual design is consistent across the full page.
- [ ] Layout works at phone, tablet and desktop widths without horizontal overflow.
- [ ] Arabic mode translates all visible UI and applies correct RTL layout.
- [ ] Recipient names and personal content are not hardcoded.
- [ ] Photos and other media can be changed through documented configuration.
- [ ] Gallery works with mouse, keyboard and touch as applicable.
- [ ] Animations do not block content and respect reduced-motion settings.
- [ ] Music controls remain usable when browser autoplay is blocked.
- [ ] No new console errors, broken asset paths or broken navigation.
- [ ] Existing user assets and unrelated changes remain untouched.
- [ ] README includes setup, run, personalization and Netlify deployment instructions.
- [ ] Netlify serves the static site from the repository root over HTTPS with all media assets loading.
- [ ] Final changes are reviewed and summarized before commit or push.

## 8. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Existing custom interactions break during refactoring | Baseline inventory and incremental changes |
| Git branch creation affects uncommitted work | Inspect status and preserve changes before branching |
| Animation libraries increase load time | Lazy-load or selectively initialize; avoid unnecessary libraries |
| Autoplay is blocked by browsers | Graceful fallback and explicit play control |
| Dragging conflicts with mobile scrolling | Pointer/touch testing and deliberate gesture boundaries |
| RTL introduces layout regressions | Test every section in both directions |
| Large photos slow the page | Responsive image sizing, dimensions and lazy loading |
| CDN or library version changes | Pin versions and document dependencies |

## 9. Git and delivery strategy

Proposed branch:
`feature/gift-website-ui-redesign`

Suggested commit sequence (only after review and approval):
1. `refactor(gift): organize frontend styles and scripts`
2. `feat(gift): establish responsive visual design system`
3. `feat(gift): redesign hero and memory sections`
4. `feat(gift): enhance gallery and scrapbook interactions`
5. `feat(gift): add refined motion and transitions`
6. `fix(gift): improve mobile and arabic rtl layouts`
7. `test(gift): verify personalization and interactions`
8. `docs(gift): document setup and content customization`

Keep commits focused. Do not commit, push, merge or deploy without the user's approval.

## 10. Working agreement

- Work as a senior frontend developer.
- Explain the proposed change and affected files before significant edits.
- Prefer small, reviewable steps over a large rewrite.
- Run relevant checks after each phase.
- Report what changed, what was tested, and any remaining issue.
- Ask before removing features, changing the design direction materially, or adding unnecessary infrastructure.
- The plan is a proposal; implementation starts only after the user approves it.

---

**Architecture decision (2026-12-17):** This is a static, personal gift website. Netlify is the only intended hosting platform. Content is maintained in the existing local configuration and static assets. No database, backend, API, authentication, admin portal, CMS, serverless functions or build pipeline is in scope. Deploy the repository root directly; add Netlify configuration only when required by an observed hosting need.

**Current state:** This document guides the existing static frontend redesign and Netlify release. Application source, assets, dependencies and Git history are not changed by this documentation update.
