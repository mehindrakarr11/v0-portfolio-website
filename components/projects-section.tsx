"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/use-in-view";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "DevFlow",
    description:
      "A modern developer collaboration platform with real-time code editing, project management, and team communication features.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "CloudSync",
    description:
      "A file synchronization service with end-to-end encryption, automatic backups, and cross-platform support for seamless file access.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop",
    technologies: ["React", "Node.js", "AWS S3", "Redis"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "AI Writer",
    description:
      "An AI-powered writing assistant that helps create, edit, and optimize content with advanced natural language processing.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    technologies: ["Python", "FastAPI", "OpenAI", "React"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "FinTrack",
    description:
      "Personal finance management app with budget tracking, expense categorization, and financial insights.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop",
    technologies: ["React Native", "Firebase", "Plaid API"],
    github: "#",
    live: "#",
    featured: false,
  },
  {
    title: "TaskFlow",
    description:
      "Minimalist task management with Kanban boards, time tracking, and team collaboration features.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
    technologies: ["Vue.js", "Supabase", "Tailwind CSS"],
    github: "#",
    live: "#",
    featured: false,
  },
  {
    title: "WeatherNow",
    description:
      "Beautiful weather app with detailed forecasts, radar maps, and severe weather alerts.",
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop",
    technologies: ["React", "OpenWeather API", "Mapbox"],
    github: "#",
    live: "#",
    featured: false,
  },
];

export function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { threshold: 0.05 });

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      ref={ref}
      id="projects"
      className="relative bg-secondary/30 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Projects
          </p>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-balance">Selected work</span>
          </h2>
        </div>

        {/* Featured Projects */}
        <div className="mb-16 space-y-24">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className={`group grid gap-8 md:grid-cols-2 md:gap-12 transition-all duration-700 ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              } ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div
                className={`relative overflow-hidden rounded-lg ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden rounded-lg border border-border bg-card">
                  <img
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <div
                className={`flex flex-col justify-center ${
                  index % 2 === 1 ? "md:order-1 md:text-right md:items-end" : ""
                }`}
              >
                <p className="mb-2 text-sm font-medium text-primary">
                  Featured Project
                </p>
                <h3 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mb-6 text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div
                  className={`mb-6 flex flex-wrap gap-2 ${
                    index % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href={project.live}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={`View ${project.title} live site`}
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div
          className={`transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="mb-8 text-xl font-semibold text-foreground">
            Other Noteworthy Projects
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, index) => (
              <a
                key={project.title}
                href={project.live}
                className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1"
                style={{ transitionDelay: `${(index + featuredProjects.length) * 100}ms` }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <ExternalLink className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex gap-3">
                    <Github className="h-4 w-4 text-muted-foreground transition-colors hover:text-foreground" />
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                  </div>
                </div>
                <h4 className="mb-2 font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <p className="mb-4 flex-1 text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-muted-foreground font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
