import { useState } from "react";
import {
  Menu,
  X,
  Landmark,
  Sheet,
  Code,
  Workflow,
  Wrench,
  Mail,
  Phone,
  Linkedin,
  ExternalLink,
  ImageIcon,
  Briefcase,
} from "lucide-react";
import { profile, experience, education, skills, projects } from "@/data/content";
import { Reveal, SectionTitle, PhotoPlaceholder } from "./Reveal";
import { LiquidButton } from "@/components/ui/luquied-glass-button";
import { LetsGoButton } from "@/components/ui/lets-go-button";

const links = ["experience", "education", "skills", "projects", "contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-lg font-bold text-foreground">
          Rohanul<span className="text-primary">.</span>
        </a>
        <ul className="hidden gap-7 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                className="text-sm capitalize text-muted-foreground transition-colors hover:text-primary"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="text-foreground md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border px-6 py-4 md:hidden">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                onClick={() => setOpen(false)}
                className="block py-2 capitalize text-muted-foreground"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Hello, I'm
          </p>
          <h1 className="mt-3 font-display text-5xl font-extrabold leading-tight text-foreground md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-lg text-foreground/80">{profile.role}</p>
          <p className="mt-3 max-w-xl text-muted-foreground">{profile.intro}</p>
          <div className="mt-8  flex gap-4 mb-6">
            <a href="#projects">
              <LetsGoButton />
            </a>

            <LiquidButton asChild size="xl">
              <a href="#contact">Contact Me</a>
            </LiquidButton>
          </div>
        </Reveal>
        <Reveal className="flex justify-center">
          <div className="rounded-full bg-primary/10 p-2 mb-4">
            <PhotoPlaceholder
              src={profile.photo}
              className="h-70 w-64 rounded-full md:h-80 md:w-80"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <SectionTitle kicker="Experience" title="Where I've worked" />
      </Reveal>
      <ol className="relative border-l border-border pl-8">
        {experience.map((e) => (
          <li key={e.company} className="mb-12 last:mb-0">
            <Reveal>
              <span className="absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full bg-primary">
                <Briefcase className="h-3 w-3 text-primary-foreground" />
              </span>
              <p className="text-sm text-primary">{e.period}</p>
              <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                {e.role} · {e.company}
              </h3>
              <p className="text-sm text-muted-foreground">{e.location}</p>
              <ul className="mt-4 space-y-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3 text-foreground/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionTitle kicker="Education" title="Academic background" />
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        {education.map((ed) => (
          <Reveal key={ed.degree}>
            <div className="h-full rounded-2xl border border-border bg-card p-6 transition hover:border-primary">
              {/* <GraduationCap className="h-6 w-6 text-primary" /> */}
              <p className="mt-4 text-sm text-primary">{ed.year}</p>
              <h3 className="mt-1 font-display font-bold text-foreground">{ed.degree}</h3>
              {ed.school && <p className="mt-2 text-sm text-muted-foreground">{ed.school}</p>}
              <p className="mt-3 inline-block rounded-full bg-secondary px-3 py-1 text-xs text-foreground">
                {ed.grade}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const skillIcons = {
  landmark: Landmark,
  sheet: Sheet,
  code: Code,
  workflow: Workflow,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionTitle kicker="Skills" title="What I work with" />
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => {
          const Icon = skillIcons[s.icon];
          return (
            <Reveal key={s.group}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-primary/15 p-2">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <h3 className="font-display font-bold text-foreground">{s.group}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span
                      key={i}
                      className="rounded-full bg-secondary px-3 py-1 text-xs text-foreground/85"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionTitle kicker="Projects" title="Selected work" />
      </Reveal>

      {/* ADD PROJECTS: edit the `projects` array in src/data/content.ts */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Reveal key={p.title}>
            <article className="group h-full overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary">
              {p.image ? (
                <img src={p.image} alt={p.title} className="aspect-video w-full object-cover" />
              ) : (
                <div className="flex aspect-video items-center justify-center bg-secondary">
                  <ImageIcon className="h-10 w-10 text-muted-foreground" />
                </div>
              )}
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-primary/15 px-3 py-1 text-xs text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.link}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary"
                >
                  View Project <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message.trim()) {
      setError("Please fill in all fields with a valid email.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const input =
    "w-full rounded-xl border border-input bg-card px-4 py-3 text-foreground outline-none transition focus:border-primary";
  const contacts = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: Linkedin, label: "linkedin.com/in/rohanul-islam", href: profile.linkedin },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionTitle kicker="Contact" title="Let's work together" />
      </Reveal>
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal>
          <p className="text-foreground/80">
            Have a role, project, or idea in mind? Send a message and I'll get back to you.
          </p>
          <ul className="mt-8 space-y-4">
            {contacts.map((c) => (
              <li key={c.href}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-4 text-foreground transition hover:text-primary"
                >
                  <span className="rounded-full border border-border p-3">
                    <c.icon className="h-5 w-5" />
                  </span>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <form onSubmit={submit} className="space-y-4">
            <input
              className={input}
              placeholder="Your name"
              maxLength={100}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className={input}
              type="email"
              placeholder="Your email"
              maxLength={255}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              className={`${input} min-h-36`}
              placeholder="Your message"
              maxLength={1000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}

            <LiquidButton>Send Message</LiquidButton>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} {profile.name}. All rights reserved.
    </footer>
  );
}
