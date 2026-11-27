import NemoBanner from "../assets/project-demo/Nemo/nemo.svg";
import Cosem1 from "../assets/project-demo/Cosem/1.png";
import Cosem2 from "../assets/project-demo/Cosem/2.png";
import Cosem3 from "../assets/project-demo/Cosem/3.png";
import Cosem4 from "../assets/project-demo/Cosem/4.png";
import Cosem5 from "../assets/project-demo/Cosem/5.png";
import Cosem6 from "../assets/project-demo/Cosem/6.png";
import Cosem7 from "../assets/project-demo/Cosem/7.png";
import Cosem8 from "../assets/project-demo/Cosem/8.png";

const ALL_PROJECTS = [
  {
    id: "nemo",
    title: "Nemo — Developer & DevOps Assistant",
    screenshots: [],
    image: [NemoBanner],
    description:
      "Cross-platform engineering CLI distributed via npm as nemo-devops. Features automated Python runtime isolation, AST codebase analysis, AWS/Supabase inspection, and asynchronous HTTP load testing.",
    technologies: [
      "python",
      "nodejs",
      "aws",
      "supabase",
      "postgres",
      "sqlite",
      "docker",
    ],
    liveUrl: "https://www.npmjs.com/package/nemo-devops",
    links: [
      {
        type: "npm",
        icon: "npm",
        href: "https://www.npmjs.com/package/nemo-devops",
      },
      {
        type: "Github",
        icon: "github",
        href: "https://github.com/Omkar-Hundre/Nemo",
      },
    ],
    details: {
      overview:
        "Nemo is a cross-platform engineering and DevOps CLI distributed on npm as nemo-devops. It automatically detects Python runtimes, creates isolated virtual environments, and performs deep AST-based codebase analysis. Integrates cloud discovery, multi-database diagnostics, and asynchronous HTTP load testing with p50/p99 latency analysis.",
      techStack: [
        {
          category: "Core CLI",
          items: "Python, Node.js (npm bootstrap wrapper)",
        },
        {
          category: "Cloud & Databases",
          items: "AWS (RDS, S3), Supabase, PostgreSQL, SQLite, MySQL",
        },
        {
          category: "Testing & Diagnostics",
          items:
            "PyTest AST generation, Asynchronous HTTP load testing (p50/p99 latency), Process monitoring",
        },
      ],
      sections: [
        {
          title: "Architecture & Bootstrap",
          bullets: [
            "Built a Python CLI with a Node.js npm bootstrap that automatically detects Python runtimes and creates isolated environments.",
            "Implemented recursive project discovery and AST-based codebase analysis across multi-module projects.",
          ],
        },
        {
          title: "Cloud & Database Diagnostics",
          bullets: [
            "Integrated AWS RDS/S3 discovery and Supabase schema inspection.",
            "PostgreSQL, SQLite, and MySQL diagnostics, read-only SQL execution, and ORM schema-drift detection.",
          ],
        },
        {
          title: "Testing & Crash Diagnostics",
          bullets: [
            "Developed process monitoring and crash diagnostics for running services.",
            "Implemented AST-based PyTest generation and asynchronous HTTP load testing with p50/p99 latency analysis.",
          ],
        },
      ],
    },
  },

  {
    id: "cosem",
    title: "COSEM — Industrial Quotation & Data ERP Engine",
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
      "Offline-first industrial ERP reducing quotation turnaround from 7 days to under 5 minutes. Built with Tauri v2, Rust, React 19, and Supabase. Deployed across 5 manufacturing companies, processing 100+ production orders.",
    technologies: [
      "tauri",
      "rust",
      "react",
      "typescript",
      "supabase",
      "postgres",
      "javascript",
    ],
    liveUrl: "https://melodic-longma-6560b6.netlify.app/",
    links: [
      {
        type: "Live App",
        href: "https://melodic-longma-6560b6.netlify.app/",
        icon: "globe",
      },
      {
        type: "Watch Video",
        href: "https://youtu.be/17XfqhVapVE",
        icon: "youtube",
      },
    ],
    details: {
      overview:
        "COSEM is an offline-first industrial quotation and data ERP platform designed for complex manufacturing workflows. It combines a high-performance Windows desktop application built with Tauri v2 and Rust for factory floor operations with a separate React 19 and TypeScript admin portal backed by Supabase PostgreSQL.",
      techStack: [
        {
          category: "Desktop Application",
          items: "Tauri v2, Rust, JavaScript",
        },
        {
          category: "Web Admin Portal",
          items: "React 19, TypeScript, Tailwind CSS",
        },
        {
          category: "Database & Backend",
          items: "Supabase, PostgreSQL, Local JSON Storage",
        },
      ],
      sections: [
        {
          title: "Calculation Engine",
          bullets: [
            "Engineered a formula-driven costing engine for nested assemblies, BOM calculations, material weights, machining costs, and dynamic commercial pricing.",
            "Reduced quotation turnaround time from 7 days to under 5 minutes.",
            "Deployed across 5 manufacturing companies, processing 100+ production orders.",
          ],
        },
        {
          title: "Offline-First Synchronization",
          bullets: [
            "Implemented offline data storage with local JSON files and localStorage.",
            "Queued background synchronization with Supabase Realtime updates and timestamp-based conflict resolution.",
            "Ensured uninterrupted offline factory operations without requiring continuous internet connectivity.",
          ],
        },
        {
          title: "Business & Production Operations",
          bullets: [
            "Automated quotation, BOM breakdown, and order acceptance document generation.",
            "Implemented role-based access control and audit tracking for pricing modifications and operational activities.",
          ],
        },
      ],
    },
  },
];

export const PROJECTS = ALL_PROJECTS;

export default ALL_PROJECTS;
