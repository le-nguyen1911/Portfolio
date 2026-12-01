import React from "react";
import { FadeIn } from "../ui/FadeIn";

interface TechItem {
  name: string;
  category: string;
  logo?: string;
  icon?: React.ReactNode;
  invertOnDark?: boolean;
}

const TECH_LOGOS: TechItem[] = [
  // Backend & Languages
  {
    name: "Java",
    category: "Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "Spring Boot",
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
  },
  {
    name: "Hibernate",
    category: "ORM",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hibernate/hibernate-original.svg",
  },
  {
    name: "Node.js",
    category: "Runtime",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  },
  {
    name: ".NET / C#",
    category: "Backend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg",
  },

  // Frontend & State Management
  {
    name: "React",
    category: "Frontend",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    name: "TypeScript",
    category: "Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    category: "Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
  {
    name: "Redux Toolkit",
    category: "State",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redux/redux-original.svg",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "HTML5",
    category: "Markup",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  },
  {
    name: "CSS3",
    category: "Styling",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  },
  {
    name: "Vite",
    category: "Build Tool",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg",
  },

  // Database & Caching
  {
    name: "PostgreSQL",
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "MySQL",
    category: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  },
  {
    name: "MongoDB",
    category: "NoSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Redis",
    category: "Caching",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg",
  },

  // DevOps, Tools & Cloud
  {
    name: "Docker",
    category: "DevOps",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  },
  {
    name: "Git",
    category: "Version Control",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    category: "CI / Repo",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
    invertOnDark: true,
  },
  {
    name: "Postman",
    category: "API Testing",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
  },
  {
    name: "Maven",
    category: "Build Tool",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/maven/maven-original.svg",
  },
  {
    name: "Gradle",
    category: "Build Tool",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/gradle/gradle-original.svg",
    invertOnDark: true,
  },
  {
    name: "IntelliJ IDEA",
    category: "IDE",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg",
  },
  {
    name: "Vercel",
    category: "Deploy",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
    invertOnDark: true,
  },

  // AI Coding Agents & Editors
  {
    name: "Claude Code",
    category: "AI Coding Agent",
    logo: "https://cdn.simpleicons.org/claude/D97757",
  },
  {
    name: "Antigravity",
    category: "Agentic IDE",
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 sm:w-12 sm:h-12 select-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="antigravity-grad"
            x1="8"
            y1="8"
            x2="40"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>
        <path
          d="M24 6L39 38H31.5L24 21.5L16.5 38H9L24 6Z"
          fill="url(#antigravity-grad)"
        />
        <circle cx="24" cy="34" r="3.5" fill="#D7E2EA" />
      </svg>
    ),
  },
  {
    name: "Cursor",
    category: "AI Code Editor",
    logo: "https://cdn.simpleicons.org/cursor/D7E2EA",
  },
  {
    name: "VS Code",
    category: "Code Editor",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  },
  {
    name: "Linux",
    category: "OS / Shell",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
  },
];

export const TechStackSection: React.FC = () => {
  return (
    <section
      id="techstack"
      className="relative w-full bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <FadeIn delay={0} y={35}>
          <div className="flex flex-col items-center text-center mb-14 sm:mb-20 md:mb-24">
            <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#D7E2EA]/60 mb-3">
              Technologies &amp; Tools
            </span>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight select-none"
              style={{ fontSize: "clamp(3rem, 11vw, 150px)" }}
            >
              Tech Stack
            </h2>
          </div>
        </FadeIn>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {TECH_LOGOS.map((tech, idx) => (
            <FadeIn key={tech.name} delay={(idx % 6) * 0.06} y={20}>
              <div className="group h-full rounded-[28px] sm:rounded-[32px] border border-[#D7E2EA]/15 bg-[#121212] p-5 sm:p-6 flex flex-col items-center justify-center text-center gap-3.5 transition-all duration-300 hover:border-[#D7E2EA]/70 hover:bg-[#181818] hover:-translate-y-1">
                {/* Logo Container */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {tech.icon ? (
                    tech.icon
                  ) : (
                    <img
                      src={tech.logo}
                      alt={`${tech.name} logo`}
                      loading="lazy"
                      className={`w-10 h-10 sm:w-12 sm:h-12 object-contain select-none ${
                        tech.invertOnDark ? "brightness-0 invert" : ""
                      }`}
                    />
                  )}
                </div>

                {/* Tech Name & Role */}
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm sm:text-base font-medium text-[#D7E2EA] tracking-wide">
                    {tech.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/45">
                    {tech.category}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
