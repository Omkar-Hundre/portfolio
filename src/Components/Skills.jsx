"use client";

import React, { useState } from "react";
import BlurFade from "./magicui/blur-fade";

const SKILL_CATEGORIES = [
  {
    category: "Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "ShadCN"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "FastAPI", "RESTful APIs", "WebSockets"],
  },
  {
    category: "Databases & Storage",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "Prisma",
      "Supabase",
      "Redis (Streams/Caching)",
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "AWS (EC2, S3, RDS, IAM, SES)",
      "Cloudflare (R2, Stream)",
      "Docker",
      "Kafka",
      "Linux",
      "Nginx",
      "PM2",
      "GitHub Actions (CI/CD)",
    ],
  },
  {
    category: "Tools & Testing",
    skills: ["Git", "Postman", "Playwright"],
  },
];

function Skills() {
  const [techStack] = useState([
    "python",
    "java",
    "js",
    "ts",
    "react",
    "nextjs",
    "tailwind",
    "nodejs",
    "express",
    "fastapi",
    "postgres",
    "mongodb",
    "prisma",
    "redis",
    "supabase",
    "aws",
    "cloudflare",
    "docker",
    "kafka",
    "linux",
    "nginx",
    "git",
    "github",
    "githubactions",
    "postman",
    "html",
    "css",
  ]);

  const [hoveredTech, setHoveredTech] = useState(null);

  const techNames = {
    python: "Python",
    java: "Java",
    js: "JavaScript",
    ts: "TypeScript",
    react: "React",
    nextjs: "Next.js",
    tailwind: "Tailwind CSS",
    nodejs: "Node.js",
    express: "Express.js",
    fastapi: "FastAPI",
    postgres: "PostgreSQL",
    mongodb: "MongoDB",
    prisma: "Prisma",
    redis: "Redis",
    supabase: "Supabase",
    aws: "AWS",
    cloudflare: "Cloudflare",
    docker: "Docker",
    kafka: "Kafka",
    linux: "Linux",
    nginx: "Nginx",
    git: "Git",
    github: "GitHub",
    githubactions: "GitHub Actions",
    postman: "Postman",
    html: "HTML5",
    css: "CSS3",
  };

  return (
    <BlurFade>
      <div className="my-10 flex flex-col justify-center">
        <div className="font-calistoga text-gray-900 text-2xl mt-2 mb-4">
          Technical Skills
        </div>

        {/* Icon Grid */}
        <div className="tech-stack-icon-container mb-6">
          <div
            className="
              grid
              grid-cols-5
              sm:grid-cols-7
              md:grid-cols-9
              place-items-center
              gap-3
            "
          >
            {techStack.map((tech) => (
              <div
                key={tech}
                className="relative inline-block w-10 sm:w-11"
                onMouseEnter={() => setHoveredTech(tech)}
                onMouseLeave={() => setHoveredTech(null)}
              >
                <img
                  className="w-full hover:scale-110 transition-transform duration-200 cursor-pointer"
                  src={`https://skillicons.dev/icons?i=${tech}`}
                  alt={`${techNames[tech] || tech} icon`}
                  loading="lazy"
                />

                {hoveredTech === tech && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 z-50 bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap pointer-events-none">
                    {techNames[tech] || tech}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Categorized Skills Breakdown matching Resume */}
        <div className="space-y-2.5 bg-gray-50/70 border border-gray-200/80 rounded-xl p-4 sm:p-5">
          {SKILL_CATEGORIES.map((item, idx) => (
            <div
              key={idx}
              className="text-xs sm:text-sm text-gray-700 leading-relaxed flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2"
            >
              <span className="font-bold text-gray-900 sm:w-36 flex-shrink-0">
                {item.category}:
              </span>
              <div className="flex flex-wrap gap-1.5 flex-1">
                {item.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-white border border-gray-200 text-gray-800 shadow-2xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BlurFade>
  );
}

export default Skills;
