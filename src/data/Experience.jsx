
import Autonoms from "../assets/experience/autonoms.jpeg";
import Doortaq from "../assets/experience/doortaq.png";

const EXPERIENCE = [
  {
    company: "Autonoms Agency",
    href: "https://autonoms.in/",
    location: "Remote",
    title: "AI Automation & Full Stack Engineer (Freelance)",
    logoUrl: Autonoms,
    start: "Sept 2024",
    end: "Oct 2026",
    duration: "2 Years 2 Months",

    description:
      "Worked across the complete software development lifecycle, building and deploying production software for corporate clients across AI Automation, Manufacturing ERP, and EdTech. Delivered 9 production products for 8 corporate clients, maintaining 99.9% uptime.",

    achievements: [
      "Designed and delivered 9 production software products for 8 corporate clients across AI Automation, Manufacturing ERP, EdTech, and business applications.",

      "Developed an AI-powered HR profile screening and resume tracking system using Python, parallel processing, and multiple evaluation algorithms. Implemented candidate profiling beyond simple binary filtering, with model calibration, temperature tuning (0.2), and prompt constraints to improve evaluation consistency and reduce hallucinations and scoring variance by 35%.",

      "Optimized batch resume screening through parallel Python processing, reducing execution time from several hours to under 10 minutes.",

      "Engineered COSEM, an offline-first industrial quotation and ERP platform using Python, Electron, React, and PostgreSQL, reducing quotation processing time from 7 days to under 5 minutes. Deployed across 5 manufacturing companies, processing 100+ production orders.",

      "Designed and developed OLAI, a visual AI workflow and agent execution platform using React, TypeScript, FastAPI, and Node.js, featuring DAG-based workflows, sandboxed execution, and asynchronous automation pipelines.",

      "Engineered LeoCliq, a media streaming Android application with a centralized administration dashboard for telemetry monitoring, error logging, and bug tracking.",

      "Managed application deployment and cloud infrastructure, including Ubuntu VPS, Docker, Nginx, PM2, SSL configuration, AWS services, and production maintenance.",

      "Worked directly with clients to understand requirements, translate business workflows into technical specifications, design application architecture, and deliver production-ready software."
    ]
  },

  {
    company: "DoorTaq Technologies",
    href: "https://www.doortaq.com/",
    location: "Remote",
    title: "AI & Software Development Intern",
    logoUrl: Doortaq, // Add DoorTaq logo later
    start: "Oct 2025",
    end: "Mar 2026",
    duration: "6 Months",

    description:
      "Worked on the development of a hyperlocal delivery platform, contributing to its Rider Mobile Application and centralized Admin CRM Portal for order and dispatch operations.",

    achievements: [
      "Developed backend functionality for live order management and automated dispatch assignment using Node.js, Express, WebSockets, and REST APIs.",

      "Designed PostgreSQL database schemas and implemented Redis caching for high-frequency rider geolocation feeds, reducing peak dispatch API response latency by 40%.",

      "Integrated AI-assisted WhatsApp workflows into the Admin CRM for automated order confirmations, dispatch notifications, and customer query routing.",

      "Worked on real-time communication between the rider application and backend services, improving operational visibility across the delivery fleet.",

      "Configured and tested API workflows using Postman to validate order processing, dispatch notifications, and customer communication."
    ]
  }
];

export default EXPERIENCE;
