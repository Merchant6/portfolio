import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Database,
  Github,
  Linkedin,
  Lock,
  Mail,
  Menu,
  ServerCog,
  ShieldCheck,
  X,
} from "lucide-react";
import React from "react";
import { useEffect, useState } from "react";
import { experiences, navItems, principles, profile, projects, skillGroups } from "./data/portfolio";

function App() {
  const [activeCaseStudySlug, setActiveCaseStudySlug] = useState(() => getCaseStudySlug());
  const activeCaseStudy = projects.find((project) => project.slug === activeCaseStudySlug);

  useEffect(() => {
    const handleHashChange = () => setActiveCaseStudySlug(getCaseStudySlug());

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-ink text-slate-100">
      <Header />
      <main>
        {activeCaseStudy ? (
          <CaseStudy project={activeCaseStudy} />
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Principles />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

function getCaseStudySlug() {
  if (typeof window === "undefined") {
    return "";
  }

  return window.location.hash.startsWith("#case-study/")
    ? window.location.hash.replace("#case-study/", "")
    : "";
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/82 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <a href="#top" className="group flex items-center gap-3" aria-label="Abdus Saboor home">
          <span className="grid h-9 w-9 place-items-center rounded-md border border-accent/35 bg-accent/10 text-sm font-semibold text-accent">
            AS
          </span>
          <span className="hidden text-sm font-medium text-slate-200 sm:inline">{profile.name}</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-400 transition hover:text-slate-100">
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-slate-300 transition hover:border-accent/40 hover:text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ink px-5 py-4 md:hidden">
          <div className="mx-auto grid max-w-6xl gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-20 sm:px-6 sm:pt-24 lg:grid-cols-[1.12fr_0.88fr] lg:px-8 lg:pb-28 lg:pt-28">
        <div className="flex flex-col justify-center">
          <p className="mb-5 text-sm font-medium text-accent">{profile.location} · 4+ years experience</p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Full-stack engineer focused on secure backend systems, APIs, and production-ready web applications.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            I build maintainable backend services, scalable APIs, queue-based workflows, and React-integrated product features using PHP, Laravel, Symfony, Node.js, MySQL, Redis, and Docker.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <PrimaryLink href="#projects">View Projects</PrimaryLink>
            <SecondaryLink href="#contact">Contact Me</SecondaryLink>
            <IconLink href={profile.github} label="GitHub" icon={<Github size={17} />} />
            <IconLink href={profile.linkedin} label="LinkedIn" icon={<Linkedin size={17} />} />
          </div>
        </div>

        <aside className="rounded-lg border border-white/10 bg-panel/70 p-5 shadow-soft lg:p-6" aria-label="Technical profile summary">
          <div className="border-b border-white/10 pb-5">
            <p className="text-sm text-slate-400">Current focus</p>
            <p className="mt-2 text-xl font-semibold text-white">Backend-heavy product engineering</p>
          </div>
          <div className="grid gap-4 py-5">
            <Signal icon={<ShieldCheck size={18} />} title="Security-aware delivery" text="RBAC, validation, rate limits, permission-scoped endpoints, audit logs." />
            <Signal icon={<ServerCog size={18} />} title="Service and workflow design" text="Clean service boundaries, queues, background jobs, and API contracts." />
            <Signal icon={<Database size={18} />} title="Data systems" text="MySQL, PostgreSQL, Redis, query optimization, migrations, and ORM workflows." />
          </div>
          <div className="rounded-md border border-accent/20 bg-accent/10 p-4">
            <p className="text-sm leading-6 text-slate-200">
              Practical experience across vulnerability management workflows, dashboards, integrations, asynchronous processing, and Linux-based deployment.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About" title="Backend-leaning, full-stack when the product needs it.">
      <p className="max-w-4xl text-base leading-8 text-slate-300 sm:text-lg">
        I am a backend-leaning full-stack engineer from Karachi, Pakistan with 4+ years of experience building secure APIs, production web applications, asynchronous workflows, and database-driven systems. I have worked across vulnerability management workflows, product-facing dashboards, API integrations, queue processing, role-based access control, audit logging, and React-integrated frontend workflows.
      </p>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools used to ship maintainable systems.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <article key={group.title} className="rounded-lg border border-white/10 bg-panel/60 p-5 transition hover:border-accent/35 hover:bg-panel">
            <h3 className="text-base font-semibold text-white">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-sm text-slate-300">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Production backend and full-stack delivery.">
      <div className="grid gap-5">
        {experiences.map((job) => (
          <article key={job.company} className="rounded-lg border border-white/10 bg-panel/60 p-5 transition hover:border-accent/30 sm:p-6">
            <div className="flex flex-col gap-2 border-b border-white/10 pb-5 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">{job.company}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{job.role}</p>
              </div>
              <p className="text-sm text-slate-400">{job.period} | {job.location}</p>
            </div>
            <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-300">{job.description}</p>
            <ul className="mt-5 grid gap-3 text-sm leading-7 text-slate-300">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Selected Projects" title="Systems, workflows, and technical explorations.">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="flex h-full flex-col rounded-lg border border-white/10 bg-panel/60 p-5 transition hover:-translate-y-1 hover:border-accent/35 hover:bg-panel sm:p-6">
            <p className="text-sm font-medium text-accent">{project.type}</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              {project.repository && (
                <a
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-md border border-white/12 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-accent/45 hover:bg-white/[0.04]"
                  aria-label={`View ${project.title} repository on GitHub`}
                >
                  <Github size={15} />
                  <span>Repository</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span key={item} className="rounded-md bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300">
                  {item}
                </span>
              ))}
            </div>
            <ul className="mt-5 grid gap-2 text-sm leading-6 text-slate-300">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <a
                href={`#case-study/${project.slug}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
                aria-label={`Read ${project.title} technical case study`}
              >
                <BookOpen size={16} aria-hidden="true" />
                <span>Read Case Study</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function CaseStudy({ project }) {
  return (
    <article className="px-5 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <a
          href="#projects"
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-white/12 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-accent/45 hover:bg-white/[0.04] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Projects</span>
        </a>

        <div className="mt-10 border-b border-white/10 pb-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Technical Case Study</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span key={item} className="rounded-md bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-300">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-5 py-8 lg:grid-cols-[0.9fr_1.1fr]">
          <CaseStudyPanel title="Problem">
            <p className="text-sm leading-7 text-slate-300">{project.caseStudy.problem}</p>
          </CaseStudyPanel>

          <CaseStudyPanel title="Architecture">
            <ul className="grid gap-3 text-sm leading-7 text-slate-300">
              {project.caseStudy.architecture.map((item) => (
                <CaseStudyBullet key={item}>{item}</CaseStudyBullet>
              ))}
            </ul>
          </CaseStudyPanel>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <CaseStudyPanel title="Key Technical Decisions">
            <ul className="grid gap-3 text-sm leading-7 text-slate-300">
              {project.caseStudy.decisions.map((item) => (
                <CaseStudyBullet key={item}>{item}</CaseStudyBullet>
              ))}
            </ul>
          </CaseStudyPanel>

          <CaseStudyPanel title="What It Shows">
            <p className="text-sm leading-7 text-slate-300">{project.caseStudy.learnings}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {project.repository && (
                <IconLink href={project.repository} label="Repository" icon={<Github size={17} />} />
              )}
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/12 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-accent/45 hover:bg-white/[0.04] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>All Projects</span>
              </a>
            </div>
          </CaseStudyPanel>
        </div>
      </div>
    </article>
  );
}

function CaseStudyPanel({ title, children }) {
  return (
    <section className="rounded-lg border border-white/10 bg-panel/60 p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function CaseStudyBullet({ children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
      <span>{children}</span>
    </li>
  );
}

function Principles() {
  const icons = [Lock, ServerCog, Database, ShieldCheck];

  return (
    <Section id="principles" eyebrow="Engineering Focus" title="How I approach product engineering.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map((principle, index) => {
          const Icon = icons[index];
          return (
            <article key={principle.title} className="rounded-lg border border-white/10 bg-panel/60 p-5 transition hover:border-accent/35">
              <div className="grid h-10 w-10 place-items-center rounded-md border border-accent/25 bg-accent/10 text-accent">
                <Icon size={19} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-white">{principle.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{principle.description}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <section id="contact" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-lg border border-accent/20 bg-panel/80 p-6 shadow-soft sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">Contact</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-white">
              Interested in working together or discussing a backend/full-stack role?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <IconLink href={`mailto:${profile.email}`} label="Email" icon={<Mail size={17} />} />
            <IconLink href={profile.github} label="GitHub" icon={<Github size={17} />} />
            <IconLink href={profile.linkedin} label="LinkedIn" icon={<Linkedin size={17} />} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.role} · {profile.location}</p>
      </div>
    </footer>
  );
}

function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function Signal({ icon, title, text }) {
  return (
    <div className="flex gap-3">
      <div className="mt-1 text-accent">{icon}</div>
      <div>
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
      </div>
    </div>
  );
}

function PrimaryLink({ href, children }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-ink transition hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink">
      {children}
    </a>
  );
}

function SecondaryLink({ href, children }) {
  return (
    <a href={href} className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/12 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-accent/45 hover:bg-white/[0.04] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink">
      {children}
    </a>
  );
}

function IconLink({ href, label, icon }) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/12 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-accent/45 hover:bg-white/[0.04] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-ink"
    >
      {icon}
      <span>{label}</span>
      {external && <ArrowUpRight size={14} aria-hidden="true" />}
    </a>
  );
}

export default App;
