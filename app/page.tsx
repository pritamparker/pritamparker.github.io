import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Phone,
  Download,
  ArrowUpRight,
  Server,
  Sparkles,
  Database,
  LayoutTemplate,
  Cloud,
  Users,
  Trophy,
  Award,
  Code2,
  GraduationCap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const nav = [
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "skills", label: "skills" },
  { id: "awards", label: "awards" },
  { id: "contact", label: "contact" },
];

const stats = [
  { value: "10+", label: "years shipping" },
  { value: "10x", label: "loan growth scaled" },
  { value: "100K+", label: "app downloads" },
  { value: "5,000+", label: "vendors onboarded" },
];

const experience = [
  {
    title: "Senior Software Engineer II – Full Stack",
    period: "Jan 2026 – Present",
    company: "Naehas Software India",
    location: "Gurugram",
    award: null,
    current: true,
    stack: ["Python", "TypeScript", "React", "PostgreSQL", "LLM Agents"],
    points: [
      "Build an AI-powered compliance review platform for banks and credit unions, where LLM-based agents review documents and videos.",
      "Integrate AI review agents, digital asset management (DAM) and Python services through async, long-running review workflows; define API contracts and structured outputs for AI findings.",
      "Ground AI findings in the source content (annotations linked to the exact document region or video timestamp) so human reviewers can verify every flag; harden multi-tenant permissions and production reliability.",
    ],
  },
  {
    title: "Lead Software Engineer – Full Stack",
    period: "Sep 2022 – Jan 2026",
    company: "SaveIN Fintech (YC-22)",
    location: "Gurugram",
    award: "Best Techie Award 2023",
    current: false,
    stack: ["Node.js", "TypeScript", "React", "Next.js", "PostgreSQL"],
    points: [
      "Owned architecture and scaling of customer and merchant platforms through 10x growth in loan disbursements (₹3–4 Cr to ₹40 Cr/month).",
      "Built a Node.js BFF/aggregation layer over backend microservices and partner APIs, with retries and failure isolation that cut client API calls and failure points in lending and repayment flows.",
      "Improved build and render performance of React/Next.js apps through code splitting, lazy loading, SSR tuning and caching; set up monitoring and alerting.",
      "Hands-on lead: set technical direction, mentored engineers through code reviews and pairing, ran sprint planning and incident reviews, and partnered with Product and Design on the roadmap.",
    ],
  },
  {
    title: "Senior Software Engineer – Full Stack",
    period: "Mar 2021 – Aug 2022",
    company: "DigiChal",
    location: "Gurugram",
    award: null,
    current: false,
    stack: ["Python", "SQLAlchemy", "PostgreSQL", "React", "Next.js"],
    points: [
      "Founding engineer: built the backend, data models, APIs and web/mobile apps from zero; onboarded 5,000+ vendors and reached 10K+ downloads in 6 months.",
      "Modelled transactional data in PostgreSQL and optimised queries and API calls to cut page load times.",
    ],
  },
  {
    title: "Senior Software Engineer",
    period: "Aug 2019 – Feb 2021",
    company: "Pidge",
    location: "Gurugram",
    award: "Best Employee Award 2020",
    current: false,
    stack: ["Node.js", "MongoDB", "React Native", "React"],
    points: [
      "Built Node.js services and real-time order tracking for a hyperlocal delivery platform with customer and rider apps (100K+ downloads).",
      "Built internal operations tools and a high-performance marketing website using caching and code optimisation.",
    ],
  },
  {
    title: "Software Engineer",
    period: "Jul 2016 – Jul 2019",
    company: "BinBill",
    location: "Gurugram",
    award: null,
    current: false,
    stack: ["Python", "React", "Angular 2+", "JavaScript"],
    points: [
      "Led bill-tracking and shopkeeper sales apps, cutting manual billing by 40% and increasing merchant engagement by 30%.",
      "Automated internal processes with Python-backed web apps.",
    ],
  },
];

const skills: { name: string; icon: LucideIcon; items: string[] }[] = [
  {
    name: "Backend",
    icon: Server,
    items: ["Node.js", "NestJS", "Express", "Python", "TypeScript", "REST APIs", "Microservices", "Event-driven & Async Workflows"],
  },
  {
    name: "AI / LLM",
    icon: Sparkles,
    items: ["LLM Agent Integration", "Structured Outputs", "Prompt Engineering", "Embeddings", "RAG", "PyTorch", "Pandas"],
  },
  {
    name: "Data",
    icon: Database,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase/Firestore", "Data Modelling", "Query Optimisation"],
  },
  {
    name: "Frontend",
    icon: LayoutTemplate,
    items: ["React", "Next.js", "React Native", "Redux", "Vue.js (familiar)", "UI/UX"],
  },
  {
    name: "Infra & Observability",
    icon: Cloud,
    items: ["AWS", "Docker", "Kubernetes", "CI/CD", "Monitoring & Alerting", "Incident Response"],
  },
  {
    name: "Leadership",
    icon: Users,
    items: ["System Design & Architecture", "Mentoring", "Code Reviews", "Pairing", "Roadmap Planning"],
  },
];

const awards: { title: string; org: string; note: string; icon: LucideIcon }[] = [
  { title: "Best Techie Award", org: "SaveIN · 2023", note: "Outstanding contributions to technology and innovation.", icon: Trophy },
  { title: "Best Employee Award", org: "Pidge · 2020", note: "Exceptional technical expertise and leadership.", icon: Award },
  { title: "Google Code Jam", org: "Qualified · 2014", note: "Global competitive programming contest.", icon: Code2 },
  { title: "1st Place – WriteACode", org: "IEEE · 2014", note: "Competitive programming event.", icon: Trophy },
  { title: "3rd Place – ACM Chapter", org: "BIT Mesra · 2013–14", note: "Weekly coding competition.", icon: Award },
];

const profile: [string, string | string[]][] = [
  ["name", "Pritam Kumar Singh"],
  ["role", "Lead Software Engineer"],
  ["location", "Gurugram, India"],
  ["experience", "10+ years"],
  ["focus", ["AI agents", "Backend", "React"]],
  ["currently", "AI compliance review @ Naehas"],
];

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="font-mono text-sm text-primary">{index}.</span>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}

function TerminalCard() {
  return (
    <div className="rounded-xl border border-border bg-card/80 backdrop-blur shadow-2xl shadow-primary/5 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted-foreground">profile.ts</span>
      </div>
      <pre className="p-5 font-mono text-[13px] leading-6 overflow-x-auto">
        <code>
          <span className="text-violet">const</span> <span className="text-cyan">engineer</span> = {"{"}
          {"\n"}
          {profile.map(([key, value]) => (
            <span key={key}>
              {"  "}
              <span className="text-foreground">{key}</span>:{" "}
              {Array.isArray(value) ? (
                <>
                  [
                  {value.map((v, i) => (
                    <span key={v}>
                      <span className="text-amber">&quot;{v}&quot;</span>
                      {i < value.length - 1 ? ", " : ""}
                    </span>
                  ))}
                  ]
                </>
              ) : (
                <span className="text-primary">&quot;{value}&quot;</span>
              )}
              ,{"\n"}
            </span>
          ))}
          {"}"};
        </code>
      </pre>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background glow */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-grid" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[900px] rounded-full bg-primary/15 blur-[120px]"
      />

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#about" className="font-mono text-sm font-medium">
            <span className="text-primary">~/</span>pritam
          </a>
          <ul className="hidden md:flex items-center gap-8 font-mono text-sm">
            {nav.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <span className="text-primary">0{i + 1}.</span> {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/PritamResume.pdf"
            download="PritamResume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-primary/40 px-4 py-2 font-mono text-sm text-primary hover:bg-primary/10 transition-colors"
          >
            <Download className="w-4 h-4" />
            resume
          </a>
        </nav>
      </header>

      <main className="relative mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section id="about" className="scroll-mt-24 pt-20 pb-24 md:pt-28">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 mb-6 font-mono text-xs text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                Building AI review agents @ Naehas
              </div>
              <p className="font-mono text-primary mb-3 cursor-blink">$ whoami</p>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
                Pritam Kumar Singh
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gradient mb-6">
                Lead Software Engineer – Full Stack
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-8 max-w-2xl">
                10+ years building high-scale backend services, async workflows
                and React platforms. I currently ship an AI-powered compliance
                review product where LLM agents analyse documents and videos for
                banks and credit unions, with every finding grounded in source
                content for human reviewers. Hands-on technical leader who sets
                architecture and mentors engineers through reviews and pairing.
              </p>
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  Get in touch
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="/PritamResume.pdf"
                  download="PritamResume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 font-medium hover:border-primary/50 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <div className="flex items-center gap-1 ml-1">
                  {[
                    { href: "https://github.com/pritamparker", icon: Github, label: "GitHub" },
                    { href: "https://linkedin.com/in/pritamparker", icon: Linkedin, label: "LinkedIn" },
                    { href: "mailto:pritamparker@gmail.com", icon: Mail, label: "Email" },
                  ].map(({ href, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="p-2.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-accent transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" /> Gurugram, India
              </p>
            </div>
            <TerminalCard />
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {stats.map((s) => (
              <div key={s.label} className="bg-card px-6 py-6">
                <div className="text-3xl font-bold tracking-tight text-gradient">{s.value}</div>
                <div className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 pb-24">
          <SectionHeading index="02" title="Where I've worked" />
          <ol className="relative border-l border-border ml-2 space-y-10">
            {experience.map((job) => (
              <li key={job.company} className="pl-8 relative">
                <span
                  className={`absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 ${
                    job.current
                      ? "border-primary bg-primary shadow-[0_0_12px] shadow-primary"
                      : "border-primary/60 bg-background"
                  }`}
                />
                <div className="group rounded-xl border border-border bg-card/60 p-6 transition-colors hover:border-primary/40 hover:bg-card">
                  <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between mb-1">
                    <h3 className="text-lg font-semibold">
                      {job.title}{" "}
                      <span className="text-primary">@ {job.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    {job.location}
                    {job.award && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-amber/10 px-2 py-0.5 text-xs text-amber">
                        <Trophy className="w-3 h-3" /> {job.award}
                      </span>
                    )}
                  </p>
                  <ul className="space-y-2.5 mb-5">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-muted-foreground leading-relaxed">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 pb-24">
          <SectionHeading index="03" title="Tech I work with" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map(({ name, icon: Icon, items }) => (
              <div
                key={name}
                className="rounded-xl border border-border bg-card/60 p-6 transition-all hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2 text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold">{name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border px-2.5 py-1 text-sm text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center">
            <div className="rounded-lg bg-cyan/10 p-2 text-cyan w-fit">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">B.E., Computer Science and Engineering</h3>
              <p className="text-sm text-muted-foreground">Birla Institute of Technology, Mesra · CGPA 7.2</p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">2012 – 2016</span>
          </div>
        </section>

        {/* Awards */}
        <section id="awards" className="scroll-mt-24 pb-24">
          <SectionHeading index="04" title="Honors & awards" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map(({ title, org, note, icon: Icon }) => (
              <div
                key={title}
                className="rounded-xl border border-border bg-card/60 p-6 transition-colors hover:border-amber/40"
              >
                <Icon className="mb-4 w-6 h-6 text-amber" />
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="font-mono text-xs text-primary mb-2">{org}</p>
                <p className="text-sm text-muted-foreground">{note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 pb-28">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-8 py-14 text-center">
            <div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px]"
            />
            <p className="relative font-mono text-sm text-primary mb-3">05. what&apos;s next?</p>
            <h2 className="relative text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Let&apos;s build something together
            </h2>
            <p className="relative mx-auto max-w-xl text-muted-foreground mb-8">
              I&apos;m always open to discussing new opportunities, interesting
              projects, or just having a chat about AI, backend systems and
              scaling teams.
            </p>
            <div className="relative flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="mailto:pritamparker@gmail.com"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                <Mail className="w-5 h-5" /> Say hello
              </a>
              <a
                href="https://linkedin.com/in/pritamparker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 font-medium hover:border-primary/50 transition-colors"
              >
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
              <a
                href="tel:+919661086188"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3 font-medium hover:border-primary/50 transition-colors"
              >
                <Phone className="w-5 h-5" /> +91-9661086188
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 font-mono text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Pritam Kumar Singh</p>
          <p>
            Built with <span className="text-primary">Next.js</span> &amp;{" "}
            <span className="text-primary">Tailwind CSS</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
