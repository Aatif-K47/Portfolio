import React from "react";
import type { StaticImageData } from "next/image";
import { CgWorkAlt } from "react-icons/cg";
import projectPizza from "@/public/projectPizza.png";
import blog from "@/public/blog.png";
import farAway from "@/public/Far away.png";

export const links = [
  { name: "Home", hash: "#home" },
  { name: "About", hash: "#about" },
  { name: "Projects", hash: "#projects" },
  { name: "Skills", hash: "#skills" },
  { name: "Experience", hash: "#experience" },
  { name: "Contact", hash: "#contact" },
] as const;

export const experiencesData = [
  {
    title: "Web Developer intern | Ford9 Solutions",
    location: "Mingora, KPK, Pakistan",
    description:
      "Gained hands-on experience with HTML, CSS, and JavaScript, building responsive web pages and improving UI/UX designs. Worked closely with senior developers, learning best practices in clean code, performance optimization, and accessibility. This role laid the foundation for frontend development skills and introduced me to React.",
    icon: React.createElement(CgWorkAlt),
    date: "Jan 2024 - Mar 2024",
  },
  {
    title: "React Developer Intern | CyberVision International",
    location: "Mingora, KPK, Pakistan",
    description:
      "Focused on React development, working on dynamic UI components and integrating APIs. Improved understanding of React hooks, state management, and reusable components. Collaborated with the team to debug issues and optimize application performance, strengthening problem-solving skills.",
    icon: React.createElement(CgWorkAlt),
    date: "Jun 2024 - Jul 2024",
  },
  {
    title: "Frontend Developer Intern | Evamp & Saanga",
    location: "Islamabad, Pakistan",
    description:
      "Developed interactive, mobile-responsive web interfaces using React and Next.js, improving page performance scores by 20%. Integrated multiple RESTful API endpoints for asynchronous, real-time data handling and streamlined state updates. Shipped client-facing UI features across Agile sprint cycles, conducting code reviews and maintaining production code quality.",
    icon: React.createElement(CgWorkAlt),
    date: "Sept 2024 - Mar 2025",
  },
  {
    title: "Frontend Developer | AgileLoop",
    location: "Islamabad, Pakistan",
    description:
      "Spearheaded frontend development of an enterprise dashboard using Next.js, TypeScript, and Tailwind CSS. Engineered a modular UI library of 30+ reusable components using Radix UI and Tailwind CSS, increasing team development velocity by 25%. Built multi-step workflow forms with client and server validation using React Hook Form and Zod, reducing form submission and input errors by 40%. Optimized performance using React Server Components, SSR, and efficient state management, cutting initial page load times by 30%.",
    icon: React.createElement(CgWorkAlt),
    date: "July 2025 - Present",
  },
] as const;

type ProjectItem = {
  title: string;
  description: string;
  tags: readonly string[];
} & (
  | { imageUrl: StaticImageData; link: string }
  // Work that cannot be shown: no screenshot or link, just a note saying so.
  | { privateNote: string }
);

export const projectsData: readonly ProjectItem[] = [
  {
    title: "Nortek: Enterprise Operations Platform",
    description:
      "Architected a full-stack solution with Next.js App Router and Server Actions. Built a Safety Management System to track hazard reports with interactive data tables and visual analytics, an Inventory Management module for stock flows, asset tracking, checkouts, and transfers, and role-based access control via Next.js middleware.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "Node.js"],
    privateNote: "Private project, can't be shown publicly",
  },
  {
    title: "Tera: No Code AI Platform for Mobile Apps",
    description:
      "Developed Tera's frontend as part of the web team, enabling real-time React Native code compilation and execution in its chat interface. Implemented RESTful APIs on the frontend for authentication, chat management, storage, and AI services.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "Node.js"],
    privateNote: "Private project, can't be shown publicly",
  },
  {
    title: "Pizza Ordering App",
    description: `A responsive pizza ordering app using React & Tailwind, featuring customization, real-time cart management, and a smooth, modern UI. 🍕🚀`,
    tags: ["React", "Tailwind"],
    imageUrl: projectPizza,
    link: "https://fastrpizza.vercel.app/",
  },
  {
    title: "Blog website",
    description:
      "A simple and modern blog website built with React and Firebase, allowing users to read, write, and manage posts in real-time. Fast, responsive, and easy to use.",
    tags: ["React", "Firebase", "Javascript", "Bootstrap"],
    imageUrl: blog,
    link: "https://blog-webcel.vercel.app/",
  },
  {
    title: "Packing todo",
    description:
      "A handy packing checklist app where users can create a list of items to pack, check them off as they go, and get a friendly message once everything is packed. Simple, intuitive, and travel-ready!",
    tags: ["React"],
    imageUrl: farAway,
    link: "https://packing-todo.vercel.app/",
  },
];

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Redux Toolkit",
  "Context API",
  "React Hook Form",
  "Zod",
  "Next.js",
  "Tailwind",
  "Radix UI",
  "shadcn/ui",
  "Git",
  "GitHub",
  "Vercel",
  "Railway",
  "Postman",
  "Firebase",
  "Framer Motion",
] as const;
