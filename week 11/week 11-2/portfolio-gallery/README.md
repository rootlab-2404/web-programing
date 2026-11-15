# Portfolio Gallery

Week 11 homework for Web Programming (K0126_002, Gachon University) by Asadbek Nosirjonov, ID 202537228.

A React app that shows my projects as reusable components and filters them by technology.

**Live demo:** https://rootlab-2404.github.io/web-programing/week%2011/week%2011-2/index.html

## Components

```
App                 holds the selected filter (useState)
├── FilterBar       buttons: All · HTML · CSS · JavaScript · API · Accessibility
└── ProjectList     filters the array, shows a message if nothing matches
      └── ProjectCard   one per project, key = project.id
```

| File | What it does |
|---|---|
| `src/App.js` | Parent component. Stores the filter and passes props down |
| `src/components/FilterBar.js` | Technology buttons with counts; calls `onChange` when clicked |
| `src/components/ProjectList.js` | Renders the matching projects with `.map()` and stable keys |
| `src/components/ProjectCard.js` | Title, description, tech stack, GitHub link and demo link |
| `src/data/projects.js` | The project data (6 projects) |
| `src/App.css` | Styles (responsive, WCAG AA contrast) |

## Run it

```bash
npx create-react-app portfolio-gallery
cd portfolio-gallery
# replace the generated src/ folder with this src/ folder
npm start
```
