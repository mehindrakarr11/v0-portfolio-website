"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/use-in-view";
import { ArrowUpRight } from "lucide-react";

const experiences = [
  {
    period: "2024 — Present",
    title: "Senior Software Engineer",
    company: "TechCorp",
    companyUrl: "#",
    description:
      "Build and maintain critical components used to construct the frontend across the whole product. Work closely with cross-functional teams to implement and advocate for best practices in web accessibility.",
    technologies: ["JavaScript", "TypeScript", "React", "Storybook"],
  },
  {
    period: "2022 — 2024",
    title: "Software Engineer",
    company: "StartupXYZ",
    companyUrl: "#",
    description:
      "Developed and shipped highly interactive web applications for product discovery. Built and maintained multiple high-traffic consumer-facing features with React and Next.js.",
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    period: "2020 — 2022",
    title: "Frontend Developer",
    company: "Digital Agency Co",
    companyUrl: "#",
    description:
      "Collaborated with designers and engineers to transform creative concepts into production-ready web experiences for clients including Fortune 500 companies.",
    technologies: ["JavaScript", "React", "SCSS", "WordPress"],
  },
  {
    period: "2019 — 2020",
    title: "Junior Developer",
    company: "WebDev Studio",
    companyUrl: "#",
    description:
      "Built responsive websites and landing pages for small businesses. Learned modern frontend development practices and collaborated in an agile environment.",
    technologies: ["HTML", "CSS", "JavaScript", "jQuery"],
  },
];

export function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { threshold: 0.1 });

  return (
    <section ref={ref} id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div
          className={`mb-16 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Experience
          </p>
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-balance">Where I&apos;ve worked</span>
          </h2>
        </div>

        <div className="space-y-2">
          {experiences.map((exp, index) => (
            <a
              key={index}
              href={exp.companyUrl}
              className={`group block rounded-lg p-6 transition-all duration-500 hover:bg-card ${
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="grid gap-4 md:grid-cols-[200px_1fr]">
                <p className="text-sm font-medium text-muted-foreground">
                  {exp.period}
                </p>
                <div>
                  <h3 className="mb-1 flex items-center gap-2 font-semibold text-foreground group-hover:text-primary transition-colors">
                    {exp.title} · {exp.company}
                    <ArrowUpRight className="h-4 w-4 opacity-0 -translate-y-1 translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0" />
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
