# Haojie Hu — Personal Website

Astro-powered bilingual (English / 中文版) academic researcher homepage for **Haojie Hu (胡浩杰)**, styled after the AcadHomepage layout (`alickzhu.github.io` reference): sticky top navigation bar with language switch, profile sidebar, structured About / Research Interests / News / Publications / Projects / Internships / Education / Honors sections, and 40%/60% `.paper-box` cards with venue corner badges.

## Structure

```text
src/
  data/             # bilingual content lives here — edit these, not the templates
    site.ts           identity, navigation, section labels, affiliations, inline logos
    profile.ts        research interests, internships, education, honors
    news.ts           dated news items with inline links and logos
    publications.ts   conference papers and preprints with takeaway highlights
    projects.ts       featured hackathon/engineering projects and compact coursework
  components/       # Masthead, Sidebar, PaperCard, HomePage, Icon
  layouts/          # BaseLayout — head tags, JSON-LD, page shell
  pages/
    index.astro       English homepage (/)
    zh/index.astro    Chinese homepage (/zh/)
  styles/           # global.css
public/assets/      # avatar, high-res paper/project figures, thumbs/, logos/
```

## Development & Build

```bash
npm install
npm run dev
npm run build
npm run preview
```

Pushing to `main` builds and deploys automatically via GitHub Actions.
