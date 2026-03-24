"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/use-in-view";

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "AWS",
];

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { threshold: 0.2 });

  return (
    <section
      ref={ref}
      id="about"
      className="relative bg-secondary/30 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div
            className={`transition-all duration-700 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-primary">
              About
            </p>
            <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl">
              <span className="text-balance">
                I&apos;m a developer passionate about crafting accessible,
                pixel-perfect user interfaces.
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                My work lies at the intersection of design and development,
                creating experiences that not only look great but are
                meticulously built for performance and usability.
              </p>
              <p>
                Currently, I&apos;m a Senior Software Engineer at{" "}
                <span className="font-medium text-foreground">TechCorp</span>,
                specializing in building design systems and accessible UI
                components that power our platform&apos;s frontend.
              </p>
              <p>
                In the past, I&apos;ve had the opportunity to develop software
                across a variety of settings — from{" "}
                <span className="font-medium text-foreground">
                  advertising agencies
                </span>{" "}
                and{" "}
                <span className="font-medium text-foreground">
                  large corporations
                </span>{" "}
                to{" "}
                <span className="font-medium text-foreground">start-ups</span>{" "}
                and{" "}
                <span className="font-medium text-foreground">
                  digital product studios
                </span>
                .
              </p>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-200 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Technologies I work with
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={skill}
                  className={`rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-all duration-500 hover:border-primary hover:text-primary`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="rounded-lg border border-border bg-card p-6">
                <p className="text-3xl font-bold text-primary">5+</p>
                <p className="text-sm text-muted-foreground">
                  Years of Experience
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">
                  Projects Completed
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <p className="text-3xl font-bold text-primary">20+</p>
                <p className="text-sm text-muted-foreground">Happy Clients</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-6">
                <p className="text-3xl font-bold text-primary">10k+</p>
                <p className="text-sm text-muted-foreground">GitHub Stars</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
