// Project data for the gallery. Each object becomes one <ProjectCard />.
const REPO = "https://github.com/rootlab-2404/web-programing/tree/main/";
const SITE = "https://rootlab-2404.github.io/web-programing/";

export const projects = [
  {
    id: "shelf-finder",
    title: "Shelf Finder",
    type: "Week 7",
    description: "Book search on the Open Library API with cover images and a reading list.",
    tech: ["JavaScript", "API"],
    github: REPO + "week%207",
    demo: SITE + "week%207/book_search.html",
  },
  {
    id: "country-atlas",
    title: "Country Atlas",
    type: "Week 6",
    description: "Country data, flags and statistics loaded live from the World Bank API.",
    tech: ["JavaScript", "API"],
    github: REPO + "week%206",
    demo: SITE + "week%206/task06.html",
  },
  {
    id: "access-lab",
    title: "Access Lab",
    type: "Week 9",
    description: "Interactive lessons on keyboard use, alt text, colour contrast and accessible forms.",
    tech: ["HTML", "CSS", "Accessibility"],
    github: REPO + "week%209/week%209-1",
    demo: SITE + "week%209/week%209-1/index.html",
  },
  {
    id: "portfolio",
    title: "Personal Portfolio",
    type: "Week 10",
    description: "Responsive portfolio with a dark mode toggle and a project filter, deployed on GitHub Pages.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: REPO + "week%2010/week%2010-1",
    demo: SITE + "week%2010/week%2010-1/index.html",
  },
  {
    id: "cybershield",
    title: "CyberShield",
    type: "Personal project",
    description: "Live security news, a threat dashboard, a password lab and a quiz.",
    tech: ["JavaScript", "API"],
    github: REPO + "cybershield",
    demo: SITE + "cybershield/index.html",
  },
  {
    id: "css-portfolio",
    title: "CSS Portfolio",
    type: "Week 3",
    description: "My first fully styled page: colours, typography, the box model and Flexbox.",
    tech: ["HTML", "CSS"],
    github: REPO + "week3/week3-1",
    demo: SITE + "week3/week3-1/Ex-8.html",
  },
];

export const technologies = ["All", "HTML", "CSS", "JavaScript", "API", "Accessibility"];
