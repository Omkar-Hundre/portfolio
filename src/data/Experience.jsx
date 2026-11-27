import Autonoms from "../assets/experience/autonoms.jpeg";
import Doortaq from "../assets/experience/doortaq.png";

const EXPERIENCE = [
  {
    company: "Autonoms",
    href: "https://autonoms.in/",
    location: "Remote",
    title: "Full Stack Software Engineer (Freelance)",
    logoUrl: Autonoms,
    start: "Sept. 2024",
    end: "Oct. 2026",
    duration: "2 Years 2 Months",
    description:
      "Built and deployed 12 production software products for 7 corporate clients across manufacturing ERP, hydraulic software, Android applications, EdTech LMS, and business websites, managing cloud infrastructure on Ubuntu VPS with Nginx and PM2.",
    achievements: [
      "Built and deployed 12 production software products for 7 corporate clients across manufacturing ERP, hydraulic software, Android applications, EdTech LMS, and business websites.",
      "Developed COSEM, an offline-first industrial quotation system with nested assembly costing, dynamic pricing, local data storage, and Supabase cloud synchronisation, reducing quotation time from 7 days to under 5 minutes.",
      "Developed and deployed ThinkSoul LMS using Next.js, Supabase, and PostgreSQL, implementing course management, rich-text editing, role-based access, and AWS S3 file storage.",
      "Configured and maintained Ubuntu VPS infrastructure for production applications using Nginx reverse proxy, PM2 process management, and deployment workflows.",
    ],
  },

  {
    company: "DoorTaq Technologies",
    href: "https://doortaq.com/",
    location: "Remote",
    title: "AI & Software Development Intern",
    logoUrl: Doortaq,
    start: "Oct. 2025",
    end: "Mar. 2026",
    duration: "6 Months",
    description:
      "Worked on the backend of a hyperlocal delivery platform serving 8,000–9,000 users, contributing to the DoorTaq Riders app and Admin CRM used for order and delivery management.",
    achievements: [
      "Worked on the backend of a hyperlocal delivery platform serving 8,000–9,000 users, contributing to the DoorTaq Riders app and Admin CRM used for order and delivery management.",
      "Built REST APIs and WebSocket-based updates using Node.js and Express.js for live order status, rider location tracking, and dispatch operations.",
      "Used Kafka to handle asynchronous order and dispatch events, with PostgreSQL for application data and Redis for frequently accessed rider location information.",
      "Integrated WhatsApp workflows with the Admin CRM for order confirmations, delivery notifications, and customer communication.",
    ],
  },
];

export default EXPERIENCE;
