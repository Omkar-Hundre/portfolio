
import Cosem1 from "../assets/project-demo/Cosem/1.png";
import Cosem2 from "../assets/project-demo/Cosem/2.png";
import Cosem3 from "../assets/project-demo/Cosem/3.png";
import Cosem4 from "../assets/project-demo/Cosem/4.png";
import Cosem5 from "../assets/project-demo/Cosem/5.png";
import Cosem6 from "../assets/project-demo/Cosem/6.png";
import Cosem7 from "../assets/project-demo/Cosem/7.png";
import Cosem8 from "../assets/project-demo/Cosem/8.png";

import OLAI1 from "../assets/project-demo/OLAI/1.jpg";

const ALL_PROJECTS = [
  {
    id: "olai",
    title: "OLAI — Visual AI Workflow & Agent Execution Engine",
    screenshots: [],
    image: [OLAI1],
    video: "https://youtu.be/wNOn777NxqQ",

    description:
      "A visual, node-based AI workflow platform for building asynchronous automation pipelines and multi-step agent workflows.",

    technologies: [
      "python",
      "fastapi",
      "typescript",
      "react",
      "nodejs",
      "tailwind",
      "playwright",
    ],

    liveUrl: "https://olai-orchestration.netlify.app",

    links: [
      {
        type: "Live App",
        icon: "external",
        href: "https://olai-orchestration.netlify.app",
      },
      {
        type: "Github",
        icon: "github",
        href: "https://github.com/Omkar-Hundre/Olai.git",
      },
      {
        type: "Watch Video",
        icon: "youtube",
        href: "https://youtu.be/wNOn777NxqQ",
      },
    ],

    details: {
      overview:
        "OLAI is a visual AI workflow and agent execution platform that allows users to build multi-step automation pipelines using interconnected nodes. It combines a React-based workflow builder with backend execution environments for running automation scripts and coordinating AI workflows.",

      techStack: [
        {
          category: "Frontend",
          items: "React, TypeScript, Tailwind CSS, ShadCN, GSAP",
        },
        {
          category: "Backend",
          items: "Python, FastAPI, Node.js",
        },
        {
          category: "Automation",
          items: "Playwright, AI Agents, Asynchronous Workflows",
        },
      ],

      sections: [
        {
          title: "Visual Workflow Builder",
          bullets: [
            "Architected a node-based visual DAG workflow builder.",
            "Enabled users to compose multi-step automation pipelines.",
            "Implemented interactive workflow construction using React and TypeScript.",
          ],
        },
        {
          title: "Execution Engine",
          bullets: [
            "Built sandboxed Python and Node.js execution environments.",
            "Implemented schema validation and error-handling mechanisms.",
            "Supported asynchronous execution of automation workflows.",
            "Achieved execution latency below 100ms.",
          ],
        },
        {
          title: "AI Automation",
          bullets: [
            "Integrated multi-step AI tool-calling workflows.",
            "Designed a modular architecture for connecting different automation nodes.",
            "Built automated PyTest routines for validating node execution and error handling.",
          ],
        },
      ],
    },
  },

  {
    id: "cosem",
    title: "COSEM — Industrial Quotation & ERP Engine",

    screenshots: [],

    image: [
      Cosem1,
      Cosem2,
      Cosem3,
      Cosem4,
      Cosem5,
      Cosem6,
      Cosem7,
      Cosem8,
    ],

    description:
      "An offline-first industrial quotation and ERP platform that reduced quotation processing time from 7 days to under 5 minutes. Deployed across 5 manufacturing companies, processing 100+ production orders.",

    technologies: [
      "python",
      "electron",
      "react",
      "postgresql",
      "sqlite",
      "javascript",
    ],

    liveUrl: "https://youtu.be/iWkT6TT8JnM",

    links: [
      {
        type: "Watch Demo",
        href: "https://youtu.be/iWkT6TT8JnM",
        icon: "youtube",
      },
    ],

    details: {
      overview:
        "COSEM is an industrial quotation and data management platform designed for manufacturing workflows. It uses a dual architecture: an offline-first desktop application for factory operators and a centralized web portal for management. The system handles complex nested assemblies, dynamic pricing and quotation generation.",

      techStack: [
        {
          category: "Desktop Application",
          items: "Electron, JavaScript, HTML5, Tailwind CSS",
        },
        {
          category: "Web Portal",
          items: "React, TypeScript",
        },
        {
          category: "Database & Backend",
          items: "PostgreSQL, SQLite, Supabase",
        },
      ],

      sections: [
        {
          title: "Calculation Engine",
          bullets: [
            "Implemented recursive calculations for multi-level nested assemblies.",
            "Developed dynamic pricing and material weight calculation logic.",
            "Built configurable formulas for complex manufacturing quotations.",
          ],
        },
        {
          title: "Offline-First Architecture",
          bullets: [
            "Designed a desktop application capable of operating without an internet connection.",
            "Implemented local SQLite snapshots and background data synchronization.",
            "Maintained data consistency between local and centralized systems.",
          ],
        },
        {
          title: "Business Operations",
          bullets: [
            "Automated quotation and order acceptance document generation.",
            "Implemented role-based access control for different user levels.",
            "Added audit tracking for pricing modifications and operational activities.",
            "Reduced quotation processing time from 7 days to under 5 minutes.",
          ],
        },
      ],
    },
  },
];

export const PROJECTS = ALL_PROJECTS;

export default ALL_PROJECTS;
