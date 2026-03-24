"use client";

import { useRef } from "react";
import { useInView } from "@/hooks/use-in-view";
import { Mail, Github, Linkedin, Twitter, ArrowUpRight } from "lucide-react";

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
];

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { threshold: 0.2 });

  return (
    <section ref={ref} id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div
          className={`transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-primary">
            Contact
          </p>
          <h2 className="mb-6 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            <span className="text-balance">Get In Touch</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            If you would like to discuss a project or just say hi, I&apos;m
            always down to chat. Currently open to freelance opportunities and
            interesting collaborations.
          </p>
        </div>

        <div
          className={`transition-all duration-700 delay-200 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="mailto:hello@alexchen.dev"
            className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:scale-105"
          >
            <Mail className="h-5 w-5" />
            Say Hello
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <p className="mt-6 text-sm text-muted-foreground">
            or email me directly at{" "}
            <a
              href="mailto:hello@alexchen.dev"
              className="text-primary hover:underline"
            >
              hello@alexchen.dev
            </a>
          </p>
        </div>

        <div
          className={`mt-16 flex items-center justify-center gap-6 transition-all duration-700 delay-300 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-primary hover:text-primary hover:scale-110"
              aria-label={link.label}
            >
              <link.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
