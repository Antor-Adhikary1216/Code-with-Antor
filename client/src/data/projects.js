export const projects = [
  {
    slug: "fashion-photos",
    title: "Fashion Photos",
    category: "Full-stack platform",
    summary:
      "A polished fashion photography platform with secure accounts, galleries, and booking workflows.",
    description:
      "Fashion Photos brings portfolios, client inquiries, and account management into one focused experience. I designed the UI system, API, database models, and authentication flow.",
    technologies: ["React", "Express", "MongoDB", "Tailwind CSS"],
    highlights: [
      "Responsive editorial-style gallery",
      "Secure authentication and protected account tools",
      "Validated contact and booking API",
    ],
    accent: "from-coral-500 to-amber-300",
    liveUrl: "",
    repositoryUrl: "",
  },
  {
    slug: "developer-journal",
    title: "Developer Journal",
    category: "Content application",
    summary:
      "A calm writing space for publishing technical notes, tutorials, and project lessons.",
    description:
      "Developer Journal is a responsive publishing experience built around readable typography and simple content management. It includes filtering, article pages, and protected editing tools.",
    technologies: ["React", "Firebase", "Node.js", "Tailwind CSS"],
    highlights: [
      "Searchable topic and article views",
      "Firebase sign-in for protected editing",
      "Accessible reading layout on every screen",
    ],
    accent: "from-acid-400 to-mint-400",
    liveUrl: "",
    repositoryUrl: "",
  },
  {
    slug: "task-compass",
    title: "Task Compass",
    category: "Productivity tool",
    summary:
      "A lightweight planning dashboard that turns large goals into clear daily actions.",
    description:
      "Task Compass explores a friendlier approach to personal planning. The interface keeps priorities visible without overwhelming the user with controls or dense charts.",
    technologies: ["React", "Express", "MongoDB", "Vite"],
    highlights: [
      "Focused daily and weekly planning views",
      "Reusable task filters and status controls",
      "Clear loading, empty, and error states",
    ],
    accent: "from-violet-400 to-fuchsia-300",
    liveUrl: "",
    repositoryUrl: "",
  },
];

export function findProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
