import type { SkillBadgeIconInterface } from "./skill-badge";

interface ProjectInterface {
  image: string;
  name: string;
  description: string;
  view?: string;
  github?: string;
  about: string;
  technologies: SkillBadgeIconInterface[];
}

export const projects: ProjectInterface[] = [
  {
    image: "/project/hadirinimg.webp",
    name: "Hadirin",
    description:
      "simple student attendance app for schools, created at the time of the exam. attendance recorded, learning monitored.",
    github: "https://github.com/IRTIDEATH/Absensi-Sederhana",
    about: "personal",
    technologies: [
      {
        name: "Typescript",
        icon: "simple-icons:typescript",
      },
      {
        name: "Next.js",
        icon: "simple-icons:nextdotjs",
      },
      {
        name: "Tanstack Query",
        icon: "simple-icons:reactquery",
      },
      {
        name: "Tailwind CSS",
        icon: "simple-icons:tailwindcss",
      },
      {
        name: "Shadcn/ui",
        icon: "simple-icons:shadcnui",
      },
      {
        name: "PostgreSQL",
        icon: "simple-icons:postgresql",
      },
      {
        name: "PrismaORM",
        icon: "simple-icons:prisma",
      },
    ],
  },
  {
    image: "/project/teremisimg.webp",
    name: "Teremis",
    view: "https://teremis.pages.dev",
    description:
      "a web platform for a custom acrylic keychain studio. designed to reflect a clean, modern, and precise brand identity. its primary focus is to make it easy for customers to understand our production services.",
    about: "personal",
    technologies: [
      {
        name: "Astro",
        icon: "simple-icons:astro",
      },
      {
        name: "Tailwind CSS",
        icon: "simple-icons:tailwindcss",
      },
      {
        name: "GSAP",
        icon: "simple-icons:gsap",
      },
    ],
  },
];
