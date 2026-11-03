
import React, { useState } from "react";
import BlurFade from "./magicui/blur-fade";

function Skills() {
  const [techStack] = useState([
    "python",
    "js",
    "ts",
    "react",
    "nextjs",
    "tailwind",
    "nodejs",
    "fastapi",
    "postgres",
    "redis",
    "mysql",
    "supabase",
    "aws",
    "docker",
    "linux",
    "nginx",
    "cloudflare",
    "git",
    "github",
    "githubactions",
    "electron",
  ]);

  const [hoveredTech, setHoveredTech] = useState(null);

  const techNames = {
    python: "Python",
    js: "JavaScript",
    ts: "TypeScript",
    react: "React",
    nextjs: "Next.js",
    tailwind: "Tailwind CSS",
    nodejs: "Node.js",
    fastapi: "FastAPI",
    postgres: "PostgreSQL",
    redis: "Redis",
    mysql: "MySQL",
    supabase: "Supabase",
    aws: "AWS",
    docker: "Docker",
    linux: "Linux",
    nginx: "Nginx",
    cloudflare: "Cloudflare",
    git: "Git",
    github: "GitHub",
    githubactions: "GitHub Actions",
    electron: "Electron.js",
  };

  return (
    <BlurFade>
      <div className="my-10 flex flex-col justify-center">
        <div className="font-calistoga text-gray-900 text-2xl mt-2 mb-4">
          Technical Skills
        </div>

        <div className="tech-stack-icon-container">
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
                  alt={`${techNames[tech]} icon`}
                  loading="lazy"
                />

                {hoveredTech === tech && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 z-50 bg-gray-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap pointer-events-none">
                    {techNames[tech]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </BlurFade>
  );
}

export default Skills;
