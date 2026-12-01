import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Download, Github, GraduationCap, Linkedin, Mail, MapPin,
  Menu, MessageCircle, Moon, Send, Sparkles, Sun, X
} from "lucide-react";
import { profile, skills, projects, experience, education } from "./data";

const navItems = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
  ["Experience", "#experience"], ["Contact", "#contact"],
];

function SectionHeading({ eyebrow, title, detail }) {
  return (
    <div className="mb-7 max-w-2xl" data-reveal>
      <p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-accent">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {detail && <p className="mt-4 leading-7 text-slate-400">{detail}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    if (!profile.email || profile.email.startsWith("YOUR_")) {
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-slate-200">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="grid-overlay" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/[.07] bg-ink/80 backdrop-blur-xl">
        <div className="section-wrap flex h-[76px] items-center justify-between">
          <a href="#home" className="font-display text-lg font-bold tracking-tight text-white">
            VJ<span className="text-accent"></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="text-sm text-slate-400 transition hover:text-white">{label}</a>
            ))}
          </nav>
          <a href="#contact" className="hidden rounded-full border border-accent/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:bg-accent/10 md:inline-flex">
            Let's talk <ArrowUpRight size={15} className="ml-2" />
          </a>
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="theme-toggle ml-3 hidden items-center justify-center rounded-full border border-white/10 p-2.5 text-slate-300 transition hover:border-accent/50 hover:text-white md:inline-flex"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="rounded-lg p-2 text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-panel px-6 py-4 md:hidden">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu} className="block py-3 text-sm text-slate-300">{label}</a>
            ))}
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {theme === "dark" ? "Light theme" : "Dark theme"}
            </button>
          </nav>
        )}
      </header>

      <main className="relative z-8">
        <section id="home" className="section-wrap flex min-h-[calc(100vh-76px)] items-center py-8">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.25fr_.75fr]">
            <div className="animate-rise">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/[.06] px-4 py-2 text-xs font-semibold tracking-wide text-mint">
                <span className="h-2 w-2 animate-pulse rounded-full bg-mint" />
                OPEN TO NEW OPPORTUNITIES
              </div>
              <p className="mb-4 text-sm font-medium text-slate-400">Hello, I'm</p>
              <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-[-.045em] text-white sm:text-6xl lg:text-7xl">
                Vaibhav<br /><span className="gradient-text">Jagtap.</span>
              </h1>
              <h2 className="mt-7 font-display text-xl font-semibold text-slate-200 sm:text-2xl">
                Software Engineer
                <span className="mt-2 block text-sm font-medium text-slate-400">
                  3 Years of Experience                 </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
                I build modern web applications and enterprise ERP solutions, turning complex business workflows into clear, reliable digital experiences.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-1 hover:shadow-glow">
                  Explore my work <ArrowUpRight size={17} className="ml-2" />
                </a>
                <a href="/Vaibhav-Jagtap-Resume.pdf" download className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-accent/60">
                  Download resume <Download size={16} className="ml-2" />
                </a>
                <a href="#contact" className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/40">
                  Get in touch <MessageCircle size={16} className="ml-2" />
                </a>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2"><MapPin size={15} /> {profile.location}</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[420px] animate-rise animation-delay-200">
              <div className="absolute -inset-5 rounded-[2rem] bg-accent/10 blur-3xl" />
              <div className="developer-card relative rounded-[2rem] border border-white/10 bg-panel/90 p-6 shadow-glow">
                <div className="profile-photo-wrap relative overflow-hidden rounded-[1.35rem]">
                  <img
                    src="/vaibhav.png"
                    alt="Vaibhav Jagtap"
                    className="profile-photo h-[420px] w-full object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>
          <a href="#about" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-1 text-xs uppercase tracking-[.2em] text-slate-600 transition hover:text-slate-300 lg:flex">Scroll to explore <ArrowDown size={14} /></a>
        </section>

        <section id="about" className="section-wrap section-space">
          <SectionHeading eyebrow="01 / About me" title="Building useful things with thoughtful code." detail="I'm a software developer with 2.6+ years of experience working on enterprise applications and ERP systems. I enjoy understanding business requirements, creating intuitive interfaces and connecting them to dependable backend services." />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: Code2, title: "Frontend engineering", body: "Responsive, reusable interfaces with React.js, TypeScript, Redux and modern styling systems." },
              { icon: BriefcaseBusiness, title: "Business applications", body: "Practical experience with manufacturing and enterprise ERP workflows across multiple business modules." },
              { icon: Sparkles, title: "End-to-end thinking", body: "From UI and API integration to data handling, validation, authorization and production support." },
            ].map(({icon: Icon, title, body}) => (
              <div key={title} className="surface-card group p-6 transition hover:-translate-y-1 hover:border-accent/40" data-reveal>
                <div className="mb-5 inline-flex rounded-xl bg-accent/10 p-3 text-accent"><Icon size={22} /></div>
                <h3 className="font-display text-lg font-bold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="section-wrap section-space">
          <SectionHeading eyebrow="02 / Tech stack" title="Tools I use to make ideas real." detail="A practical toolkit for building maintainable frontend experiences, integrating APIs and supporting data-driven applications." />
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((group, index) => (
              <div key={group.group} className="surface-card p-6" data-reveal>
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-white">{group.group}</h3>
                  <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(item => <span key={item} className="skill-chip">{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section-wrap section-space">
          <SectionHeading eyebrow="03 / Selected work" title="Projects built around real workflows." detail="Enterprise software is more than screens and forms. These projects helped me work with interconnected modules, business rules and real users." />
          <div className="space-y-6">
            {projects.map((project, index) => (
              <article key={project.name} className="surface-card overflow-hidden" data-reveal>
                <div className={`h-1 w-full ${project.accent === "violet" ? "bg-accent" : "bg-mint"}`} />
                <div className="grid gap-8 p-6 md:grid-cols-[.8fr_1.2fr] md:p-9">
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
                      {/* <span className="h-px w-8 bg-line" /> */}
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">{project.period}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold text-white">{project.name}</h3>
                    <p className="mt-2 text-sm font-medium text-accent">{project.type}</p>
                    <p className="mt-5 text-sm leading-7 text-slate-400">{project.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map(item => <span key={item} className="skill-chip">{item}</span>)}
                    </div>
                  </div>
                  <div className="contributions-panel rounded-2xl border border-white/[.06] bg-ink/60 p-5 md:p-6">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[.2em] text-slate-500">My contributions</p>
                    <ul className="space-y-4">
                      {project.contributions.map(item => (
                        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                          <Check size={16} className="mt-1 shrink-0 text-mint" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section-wrap section-space">
          <SectionHeading eyebrow="04 / Journey" title="Experience & education." detail="A steady journey of learning, building and contributing to software products." />
          <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <h3 className="mb-5 flex items-center gap-3 font-display text-xl font-bold text-white"><BriefcaseBusiness className="text-accent" /> Work experience</h3>
              <div className="relative space-y-5 border-l border-line pl-7">
                {experience.map(item => (
                  <div key={item.company} className="relative">
                    <span className="absolute -left-[34px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink" />
                    <p className="text-xs font-semibold uppercase tracking-widest text-accent">{item.period}</p>
                    <h4 className="mt-2 font-display text-lg font-bold text-white">{item.role}</h4>
                    <p className="mt-1 text-sm text-slate-400">{item.company} 
                      {/* <span className="text-slate-600">· {item.location}</span> */}
                      </p>
                    <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-5 flex items-center gap-3 font-display text-xl font-bold text-white"><GraduationCap className="text-mint" /> Education</h3>
              <div className="space-y-4">
                {education.map(item => (
                  <div key={item.degree} className="surface-card p-5">
                    <p className="text-xs font-semibold tracking-widest text-mint">{item.period}</p>
                    <h4 className="mt-3 font-display text-base font-bold text-white">{item.degree}</h4>
                    <p className="mt-2 text-sm text-slate-400">{item.institute}</p>
                    {item.result && <p className="mt-2 text-xs text-slate-500">{item.result}</p>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-space">
          <div className="opportunity-panel relative overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/15 via-panel to-mint/5 p-8 sm:p-12">
            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-accent">What I'm looking for</p>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Let's build software that makes a difference.</h2>
              <p className="mt-5 leading-8 text-slate-400">I'm interested in opportunities where I can contribute to meaningful products, take on technical challenges and continue growing with a collaborative engineering team.</p>
              <a href="#contact" className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-1">Start a conversation <ArrowRight size={16} className="ml-2" /></a>
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap section-space pb-24">
          <SectionHeading eyebrow="05 / Contact" title="Have a role or a project in mind?" detail="I'd be happy to connect. Reach out through email or find me on LinkedIn and GitHub." />
          <div className="grid gap-5 md:grid-cols-[1fr_1fr]">
            <div className="surface-card p-7">
              <p className="text-sm text-slate-400">The best way to reach me</p>
              <button onClick={copyEmail} className="mt-3 flex max-w-full items-center gap-3 break-all text-left font-display text-lg font-bold text-white transition hover:text-accent">
                <Mail className="shrink-0 text-accent" size={20} /> {profile.email}
              </button>
              <p className="mt-3 text-xs text-slate-600">{copied ? "Email copied to clipboard." : "Click to copy my email address."}</p>
              <a href={`mailto:${profile.email}`} className="mt-7 inline-flex items-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/60 hover:bg-accent/10">
                Send an email <Send size={15} className="ml-2" />
              </a>
            </div>
            <div className="surface-card flex flex-col justify-between p-7">
              <div>
                <p className="text-sm text-slate-400">Connect with me</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></a>
                  <a className="social-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={14} /></a>
                </div>
              </div>
              <p className="mt-10 text-sm text-slate-500"><MapPin size={15} className="mr-2 inline text-accent" />{profile.location}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[.07]">
        <div className="section-wrap flex flex-col items-center justify-between gap-3 py-7 text-center text-xs text-slate-600 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Vaibhav Jagtap.</p>
          <a href="#home" className="inline-flex items-center gap-2 transition hover:text-white">Back to top <ArrowUpRight size={13} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
