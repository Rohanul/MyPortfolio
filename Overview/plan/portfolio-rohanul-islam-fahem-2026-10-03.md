# Portfolio: Rohanul Islam Fahem

A single scrolling page with a dark, minimal look. The menu at the top stays visible and scrolls smoothly to each section.

## Sections (in order)
1. **Hero**: your name in large type, your role, a one-line intro, and "View My Work" / "Contact Me" buttons. A round photo placeholder sits on the right, with soft gradient shapes drifting in the background.
2. **About**: your full bio with a photo placeholder, plus a row of three quick facts: Location, Education, Focus.
3. **Experience**: a vertical timeline with DGV (AI Development) and Sundarban Courier (Finance Intern), each with its bullet points.
4. **Education**: three cards for the Bachelor's, HSC and SSC, showing grades and years.
5. **Skills**: five groups, each with an icon: Finance, Financial Software, Frontend, Automation, Tools. Each skill shows as a small tag.
6. **Projects**: three placeholder cards. Each has an image, title, description, tech tags and a "View Project" link.
7. **Contact**: a form for name, email and message, next to clickable email, phone and LinkedIn links with icons.
8. **Footer**: a copyright line.

## Style
- Near-black background, off-white text and one teal-green accent color.
- Headings use Plus Jakarta Sans and body text uses Inter.
- Sections fade in gently as you scroll to them.
- Works on mobile, with a menu button on small screens.

## Technical details
- All text lives in `src/data/content.ts`: profile, experience, education, skills and projects. You add a new project by adding an item to the `projects` array.
- Code comments mark where to swap in your photo and where to add projects.
- Components go in `src/components/portfolio/*`, and `src/routes/index.tsx` puts them together.
- Fade-ins use IntersectionObserver. Smooth scrolling uses CSS `scroll-behavior` and the sections are anchor-linked, as you asked for a single page.
- Icons come from lucide-react.
- The contact form checks its fields, then opens your email app with the message filled in (mailto). It needs no backend; a database can be added later.
- The page gets proper title and description tags for search and sharing. The colors are set as theme values in `styles.css`.
