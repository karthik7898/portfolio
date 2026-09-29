"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";
import * as Dialog from "@radix-ui/react-dialog";
import emailjs from "@emailjs/browser";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Mesh } from "three";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleDot,
  Code2,
  Command,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Search,
  Send,
  Sparkles as SparklesIcon,
  Sun,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = ["About", "Skills", "Experience", "Projects", "GitHub", "Contact"];
const roles = [
  "Full-Stack Developer",
  "React · Node.js · Java",
  "Computer Science Student",
];
const skills = [
  {
    title: "Frontend",
    icon: "⌘",
    color: "from-violet-500 to-fuchsia-400",
    items: ["React.js", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Backend",
    icon: "{ }",
    color: "from-blue-500 to-cyan-400",
    items: ["Java", "Spring Boot", "Node.js", "Express.js"],
  },
  {
    title: "Database",
    icon: "◉",
    color: "from-emerald-500 to-teal-400",
    items: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & DevOps",
    icon: "↗",
    color: "from-orange-500 to-amber-300",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Maven",
      "CI/CD",
      "VS Code",
    ],
  },
  {
    title: "Cloud & APIs",
    icon: "API",
    color: "from-sky-500 to-indigo-400",
    items: ["Vercel", "Render", "MongoDB Atlas", "Swagger/OpenAPI"],
  },
  {
    title: "Machine Learning",
    icon: "ML",
    color: "from-cyan-500 to-blue-400",
    items: ["Python", "Pandas", "NumPy", "Scikit-learn", "NLTK"],
  },
  {
    title: "Concepts",
    icon: "◇",
    color: "from-pink-500 to-rose-400",
    items: [
      "REST APIs",
      "Authentication",
      "Authorization",
      "Data Structures & Algorithms",
      "Operating Systems",
      "OOP",
      "DBMS",
      "SDLC",
      "Prompt Engineering",
      "LLM Basics",
    ],
  },
];
const experiences = [
  {
    role: "Full Stack Developer",
    company: "Verdits · Student Startup",
    date: "Current",
    active: true,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    text: "Contributing across a full-stack legal-tech product, with primary work on lawyer and student modules and shared authentication, API, and production workflows.",
    bullets: ["Role-based access", "Lawyer discovery", "Case and hearing workflows", "Student networking and internships"],
  },
  {
    role: "Prompt Engineering Intern",
    company: "EduSkills · AICTE",
    date: "Apr 2026 — Jun 2026",
    tags: ["Prompt Engineering", "LLM Basics"],
    text: "Completed prompt engineering internship work through EduSkills and AICTE.",
    bullets: [],
  },
  {
    role: "Java Full Stack Developer Intern",
    company: "EduSkills · AICTE",
    date: "Jan 2026 — Mar 2026",
    tags: ["Spring Boot", "Java", "REST APIs", "Databases"],
    text: "Completed Java full-stack developer internship training through EduSkills and AICTE.",
    bullets: [],
  },
];

type DetailedProject = {
  title: string;
  type: string;
  badge?: string;
  private: boolean;
  tech: string[];
  description: string;
  features: string[];
  repo?: string;
  gradient: string;
  number: string;
  featured?: boolean;
};

type CompactProject = {
  title: string;
  type: string;
  tech: string;
  repo: string;
  icon: React.ReactNode;
};

function isFeaturedProject(
  project: DetailedProject | CompactProject | undefined,
): boolean {
  return Boolean(project && "featured" in project && project.featured);
}

const projects: DetailedProject[] = [
  {
    title: "Verdits",
    type: "Startup",
    badge: "Featured | Startup",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Socket.io"],
    description:
      "A legal-tech platform connecting clients, lawyers, and students through lawyer discovery, appointments, collaborative case management, and professional networking workflows. My primary contributions are in the lawyer and student modules across a shared full-stack architecture.",
    features: [
      "JWT and role-based access",
      "Case and hearing workflows",
      "Google Calendar integration",
      "Geolocation discovery",
      "Socket.io and Groq API",
    ],
    private: true,
    gradient: "from-violet-600/30 via-fuchsia-500/10 to-transparent",
    number: "01",
    featured: true,
  },
  {
    title: "AuraLearn-LMS",
    type: "Full Stack",
    badge: "Featured | Resume project",
    private: false,
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "bcrypt.js"],
    description: "An independently developed learning management system with Student, Trainee, and Admin modules for course creation, enrollment, lessons, materials, and learning progress. Protected REST APIs use JWT authentication, role-based access, and bcrypt password hashing.",
    features: ["Course and lesson management", "Enrollment and progress", "Role-based access", "Vercel and Render deployment"],
    repo: "https://github.com/karthik7898/AuraLearn-Lms",
    gradient: "from-cyan-600/25 via-violet-500/10 to-transparent",
    number: "02",
    featured: true,
  },
  {
    title: "PhonePe Wallet",
    type: "Full Stack",
    badge: undefined,
    private: false,
    tech: ["React.js", "Spring Boot", "MySQL", "Swagger"],
    description:
      "Digital wallet application with balance management, transaction tracking, and secure REST APIs.",
    features: [
      "Wallet management",
      "Money transfers",
      "Transaction history",
      "Swagger docs",
    ],
    repo: "https://github.com/karthik7898/PhonePe_Wallet",
    gradient: "from-indigo-600/30 via-violet-500/10 to-transparent",
    number: "04",
  },
  {
    title: "Trading Platform",
    type: "Full Stack",
    badge: undefined,
    private: false,
    tech: ["React.js", "Spring Boot", "Spring Security", "MySQL"],
    description:
      "Stock trading simulation platform with portfolio management and auditable transaction tracking.",
    features: [
      "Portfolio management",
      "Buy / Sell operations",
      "Authentication",
      "Transaction history",
    ],
    repo: "https://github.com/karthik7898/Trading_Platform",
    gradient: "from-cyan-600/25 via-blue-500/10 to-transparent",
    number: "05",
  },
  {
    title: "Student–Course Microservices",
    type: "Backend",
    badge: undefined,
    private: false,
    tech: ["Spring Boot", "Eureka", "Feign Client", "MySQL"],
    description:
      "A distributed system demonstrating service discovery and reliable inter-service communication.",
    features: [
      "Eureka Server",
      "Feign Client",
      "Distributed architecture",
      "REST APIs",
    ],
    repo: undefined,
    gradient: "from-emerald-600/25 via-cyan-500/10 to-transparent",
    number: "06",
  },
];
const smallProjects: Array<DetailedProject | CompactProject> = [
  {
    title: "MERN Task Manager",
    type: "Full Stack",
    badge: undefined,
    private: false,
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Redux", "JWT"],
    description:
      "A secure full-stack task manager for creating, organizing, and updating work through responsive, authenticated workflows.",
    features: ["JWT authentication", "Redux state management", "CRUD REST APIs", "Protected routes"],
    repo: "https://github.com/karthik7898/Task-Management-System",
    gradient: "from-amber-600/25 via-orange-500/10 to-transparent",
    number: "07",
  },
  {
    title: "Movie Recommender System",
    type: "Machine Learning",
    private: false,
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "NLTK", "Streamlit"],
    description:
      "A content-based movie recommendation system built from TMDB metadata. Pandas preprocessing and feature engineering feed CountVectorizer, NLTK stemming, and cosine similarity; Streamlit serves recommendations from serialized data and similarity matrices.",
    features: ["TMDB 5000 datasets", "Metadata feature engineering", "NLP stemming and cosine similarity", "Streamlit interface"],
    repo: "https://github.com/karthik7898/movie-recommender-system",
    gradient: "from-pink-600/25 via-violet-500/10 to-transparent",
    number: "03",
    badge: "Featured | Resume project",
    featured: true,
  },
  {
    title: "Netflix Clone",
    type: "Frontend",
    badge: undefined,
    private: false,
    tech: ["HTML5", "CSS3", "Flexbox", "CSS Grid"],
    description:
      "A responsive Netflix-inspired interface focused on visual accuracy, modern layouts, and a polished cross-device experience.",
    features: ["Responsive design", "Streaming-style UI", "Cross-device layouts", "Pixel-focused styling"],
    repo: "https://github.com/karthik7898/karthik7898.netflix-clone-html-css",
    gradient: "from-red-600/25 via-rose-500/10 to-transparent",
    number: "08",
  },
];

function Scene() {
  const mesh = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (mesh.current) {
      mesh.current.rotation.x += delta * 0.08;
      mesh.current.rotation.y += delta * 0.12;
    }
  });
  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 2, 3]} intensity={18} color="#8b5cf6" />
      <pointLight position={[-3, -2, 2]} intensity={12} color="#38bdf8" />
      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={1}>
        <Icosahedron ref={mesh} args={[1.45, 8]}>
          <MeshDistortMaterial
            color="#17102f"
            roughness={0.18}
            metalness={0.65}
            distort={0.28}
            speed={1.7}
          />
        </Icosahedron>
      </Float>
      <Sparkles count={55} scale={5} size={1.5} speed={0.25} color="#c4b5fd" />
    </>
  );
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.24em] text-violet-300">
        <span className="h-px w-8 bg-violet-400" />
        {eyebrow}
      </div>
      <div className="grid gap-5 md:grid-cols-[1fr_.7fr] md:items-end">
        <h2 className="font-display text-4xl font-semibold tracking-[-.045em] text-white md:text-6xl">
          {title}
        </h2>
        {copy && (
          <p className="max-w-xl leading-7 text-zinc-400 md:justify-self-end">
            {copy}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (r) {
          gsap.to(ref.current, {
            x: (e.clientX - r.left - r.width / 2) * 0.14,
            y: (e.clientY - r.top - r.height / 2) * 0.14,
            duration: 0.35,
          });
        }
      }}
      onMouseLeave={() => gsap.to(ref.current, { x: 0, y: 0, duration: 0.5 })}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  return (
    <motion.article
      style={{
        rotateX: useSpring(rx),
        rotateY: useSpring(ry),
        transformStyle: "preserve-3d",
      }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        rx.set(((e.clientY - r.top) / r.height - 0.5) * -5);
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 7);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.article>
  );
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  return (
    <motion.span
      onViewportEnter={() => {
        const obj = { n: 0 };
        gsap.to(obj, {
          n: value,
          duration: 1.6,
          ease: "power3.out",
          onUpdate: () => setCount(Math.round(obj.n)),
        });
      }}
      viewport={{ once: true }}
    >
      {count}
      {suffix}
    </motion.span>
  );
}

function CommandPalette({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  const [q, setQ] = useState("");
  const items = [
    ...nav.map((n) => ({
      name: `Go to ${n}`,
      href: `#${n.toLowerCase()}`,
      icon: ChevronRight,
    })),
    {
      name: "Open GitHub",
      href: "https://github.com/karthik7898",
      icon: Github,
    },
    {
      name: "Email Karthikeya",
      href: "mailto:chukka.karthik2805@gmail.com",
      icon: Mail,
    },
  ].filter((i) => i.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: -15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                className="glass fixed left-1/2 top-[18%] z-[100] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl p-2 shadow-2xl"
              >
                <Dialog.Title className="sr-only">Command palette</Dialog.Title>
                <div className="flex items-center gap-3 border-b border-white/10 px-4">
                  <Search className="size-5 text-zinc-500" />
                  <input
                    autoFocus
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Type a command or search…"
                    className="h-14 flex-1 bg-transparent text-white outline-none placeholder:text-zinc-600"
                  />
                  <kbd className="rounded border border-white/10 px-2 py-1 text-[10px] text-zinc-500">
                    ESC
                  </kbd>
                </div>
                <div className="max-h-80 space-y-1 p-2">
                  {items.map(({ name, href, icon: Icon }) => (
                    <a
                      key={name}
                      href={href}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-zinc-300 hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="size-4 text-violet-400" />
                      {name}
                      <ArrowUpRight className="ml-auto size-3 opacity-40" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

export default function Portfolio() {
  const [role, setRole] = useState(0);
  const [menu, setMenu] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [light, setLight] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [repos, setRepos] = useState<number | null>(null);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, 180]);
  useEffect(() => {
    const a = setTimeout(() => setLoading(false), 1250);
    const b = setInterval(() => setRole((r) => (r + 1) % roles.length), 2200);
    fetch("https://api.github.com/users/karthik7898")
      .then((r) => {
        if (!r.ok) throw new Error("GitHub profile request failed");
        return r.json();
      })
      .then((d) => setRepos(d.public_repos ?? null))
      .catch(() => null);
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmd((v) => !v);
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      clearTimeout(a);
      clearInterval(b);
      window.removeEventListener("keydown", key);
    };
  }, []);
  const filtered = useMemo(
    () =>
      [...projects, ...smallProjects]
        .filter((p) => {
          const matchesFilter = filter === "All" || p.type === filter;
          const searchable = "description" in p
            ? `${p.title} ${p.description} ${p.tech.join(" ")}`
            : `${p.title} ${p.tech}`;
          return matchesFilter && searchable.toLowerCase().includes(query.trim().toLowerCase());
        })
        .sort((a, b) => Number("featured" in b && b.featured) - Number("featured" in a && a.featured)),
    [filter, query],
  );
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setContactError(null);
    setSent(false);
    const form = e.currentTarget;
    const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    try {
      if (service && template && key)
        await emailjs.sendForm(service, template, form, { publicKey: key });
      else {
        const data = new FormData(form);
        window.location.href = `mailto:chukka.karthik2805@gmail.com?subject=${encodeURIComponent(`Portfolio message from ${data.get("from_name")}`)}&body=${encodeURIComponent(String(data.get("message")))}`;
        return;
      }
      setSent(true);
      form.reset();
    } catch {
      setContactError("The message could not be sent. Please email me directly instead.");
    } finally {
      setSending(false);
    }
  };
  return (
    <main
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      className={cn(
        "relative min-h-screen overflow-hidden bg-ink text-white",
        light && "brightness-[1.12]",
      )}
    >
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-[120] grid place-items-center bg-ink"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="mx-auto mb-5 size-12 rounded-full border border-violet-400/20 border-t-violet-400"
              />
              <div className="font-display text-sm tracking-[.35em] text-zinc-400">
                KC / PORTFOLIO
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed left-0 top-0 z-[110] h-[2px] w-full origin-left bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400"
      />
      <motion.div
        style={{ x: mx, y: my }}
        className="custom-cursor pointer-events-none fixed left-0 top-0 z-[115] size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/70 mix-blend-difference"
      />
      <div className="pointer-events-none fixed inset-0 z-0 grid-bg opacity-70 mask-fade" />
      <div className="noise pointer-events-none fixed inset-0 z-[1] opacity-[.025]" />
      <div className="aurora fixed -left-40 top-20 z-0 h-96 w-96 bg-violet-600" />
      <div className="aurora fixed -right-32 top-[30rem] z-0 h-80 w-80 bg-blue-600" />
      <CommandPalette open={cmd} setOpen={setCmd} />
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav className="glass mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-3 md:px-5">
          <a
            href="#home"
            className="flex items-center gap-2 font-display font-bold"
          >
            <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-xs">
              KC
            </span>
            <span className="hidden sm:block">Karthikeya</span>
          </a>
          <div className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                className="rounded-full px-3 py-2 text-xs text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                {n}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCmd(true)}
              aria-label="Open command palette"
              className="hidden h-8 items-center gap-2 rounded-full border border-white/10 px-3 text-xs text-zinc-400 sm:flex"
            >
              <Command className="size-3" /> K{" "}
              <span className="text-zinc-600">Ctrl K</span>
            </button>
            <button
              onClick={() => setLight((v) => !v)}
              aria-label="Toggle theme"
              className="grid size-8 place-items-center rounded-full text-zinc-400 hover:bg-white/10"
            >
              {light ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <button
              onClick={() => setMenu((v) => !v)}
              aria-label="Toggle menu"
              className="grid size-8 place-items-center rounded-full lg:hidden"
            >
              {menu ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
        {menu && (
          <div className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden">
            {nav.map((n) => (
              <a
                onClick={() => setMenu(false)}
                key={n}
                href={`#${n.toLowerCase()}`}
                className="block rounded-xl px-4 py-3 text-sm text-zinc-300 hover:bg-white/10"
              >
                {n}
              </a>
            ))}
          </div>
        )}
      </header>

      <section
        id="home"
        className="relative z-10 flex min-h-screen items-center px-5 pb-16 pt-28"
      >
        <motion.div
          style={{ y: heroY }}
          className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.15fr_.85fr]"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.25 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-3 py-1.5 text-xs text-emerald-300"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              Final-year CSE student | Open to opportunities
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35, duration: 0.8 }}
              className="font-display text-[clamp(3.5rem,9vw,8.5rem)] font-semibold leading-[.82] tracking-[-.075em]"
            >
              <span className="block text-zinc-500">Hi, I&apos;m</span>
              <span className="text-gradient">Karthikeya.</span>
            </motion.h1>
            <div className="mt-8 h-9 overflow-hidden font-display text-xl text-zinc-300 md:text-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={role}
                  initial={{ y: 32, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -32, opacity: 0 }}
                  transition={{ duration: 0.38 }}
                  className="flex items-center gap-3"
                >
                  <span className="h-px w-8 bg-violet-400" />
                  {roles[role]}
                </motion.div>
              </AnimatePresence>
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.65 }}
              className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 md:text-lg"
            >
              Final-year CSE student building practical full-stack software with
              React, Node.js, Java, and Spring Boot - from product interfaces and
              REST APIs to databases, authentication, and deployment.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Magnetic>
                <Button asChild>
                  <a href="#projects">
                    View projects <ArrowDown className="size-4" />
                  </a>
                </Button>
              </Magnetic>
              <Button variant="outline" asChild>
                <a href="/Karthikeya%27s_Resume.pdf" download="Karthikeya-Chukka-Resume.pdf">
                  Resume <Download className="size-4" />
                </a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="#contact">
                  Contact me <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs uppercase tracking-[.18em] text-zinc-600"
            >
              <span className="flex items-center gap-2">
                <MapPin className="size-3 text-violet-400" />
                Hyderabad, India
              </span>
              <span>Final Year CSE</span>
              <span>CGPA 8.68</span>
            </motion.div>
          </div>
          <div className="relative hidden h-[560px] lg:block">
            <div className="absolute inset-8 rounded-full bg-violet-500/10 blur-3xl" />
            <Canvas camera={{ position: [0, 0, 4.6], fov: 48 }} dpr={[1, 1.5]}>
              <Scene />
            </Canvas>
            <div className="glass absolute bottom-16 left-4 rounded-2xl p-4 animate-float">
              <div className="mb-1 text-[10px] uppercase tracking-[.18em] text-zinc-500">
                Currently building
              </div>
              <div className="flex items-center gap-2 font-display text-sm">
                <Zap className="size-4 text-violet-400" />
                Verdits · Legal Tech
              </div>
            </div>
            <div className="glass absolute right-0 top-24 rounded-2xl p-4 animate-float [animation-delay:-2s]">
              <Code2 className="mb-3 size-5 text-cyan-400" />
              <div className="font-display text-2xl font-semibold">
                Full Stack
              </div>
              <div className="text-xs text-zinc-500">Ideas → production</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 border-y border-white/[.06] bg-white/[.018] py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 text-xs uppercase tracking-[.2em] text-zinc-600 md:justify-between">
          <span className="text-zinc-400">Tools I build with</span>
          {[
            "React",
            "Spring Boot",
            "Node.js",
            "MongoDB",
            "MySQL",
          ].map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="relative z-10 mx-auto max-w-7xl px-5 py-28 md:py-40"
      >
        <SectionTitle
          eyebrow="About"
          title="Full-stack student developer."
        />
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <div className="gradient-border glass relative overflow-hidden rounded-[2rem] p-7 md:p-10">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl" />
              <div className="mb-16 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 font-display text-xl font-bold shadow-[0_0_50px_rgba(124,58,237,.3)]">
                KC
              </div>
              <blockquote className="font-display text-2xl font-medium leading-snug tracking-tight text-zinc-100 md:text-3xl">
                “I like turning ambitious ideas into useful products—then making
                the code underneath them worthy of the experience.”
              </blockquote>
              <div className="mt-8 flex items-center gap-3 text-sm text-zinc-500">
                <MapPin className="size-4 text-violet-400" />
                Hyderabad, India
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center">
            <p className="text-xl leading-9 text-zinc-300">
              I&apos;m a final-year Computer Science Engineering student at{" "}
              <span className="text-white">Malla Reddy University</span>,
              building real-world software across frontend, backend, databases,
              and deployment.
            </p>
            <p className="mt-6 leading-7 text-zinc-500">
              I work with React, Node.js, Express, Java, and Spring Boot, and
              have contributed to a student startup product. I enjoy taking a
              feature across its UI, REST API, data model, authentication, and
              deployment details.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-3">
              {[


                { v: 8.68 , l: "CGPA" },
                { v: 7, s: "+", l: "Projects" },
                { v: 3, s: "+", l: "Experiences" },

              ].map((x) => (
                <div
                  key={x.l}
                  className="rounded-2xl border border-white/[.08] bg-white/[.025] p-4"
                >
                  <div className="font-display text-2xl font-semibold text-white">
                    {x.v}
                  </div>

                 
                  <div className="mt-1 text-xs text-zinc-600">{x.l}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-white/[.08] p-5">
              <GraduationCap className="size-7 text-violet-400" />
              <div>
                <div className="font-medium">
                  B.Tech · Computer Science Engineering
                </div>
                <div className="mt-1 text-sm text-zinc-500">
                  Malla Reddy University · 2023—2027
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="skills"
        className="relative z-10 border-y border-white/[.06] bg-white/[.015] px-5 py-28 md:py-40"
      >
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Expertise"
            title="The stack behind the work."
            copy="A practical toolkit for moving from a blank canvas to a secure, scalable product."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {skills.map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 0.06}
                className="h-full"
              >
                <motion.div
                  whileHover={{ y: -7 }}
                  className="glass group h-full min-h-64 overflow-hidden rounded-3xl p-6"
                >
                  <div
                    className={cn(
                      "mb-10 grid size-12 place-items-center rounded-2xl bg-gradient-to-br font-mono font-bold shadow-lg",
                      s.color,
                    )}
                  >
                    {s.icon}
                  </div>
                  <h3 className="font-display text-xl font-semibold">
                    {s.title}
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[.08] bg-black/20 px-3 py-1.5 text-xs text-zinc-400 transition group-hover:border-white/[.14] group-hover:text-zinc-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div
                    className={cn(
                      "absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30",
                      s.color,
                    )}
                  />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="relative z-10 mx-auto max-w-7xl px-5 py-28 md:py-40"
      >
        <SectionTitle
          eyebrow="Experience"
          title="Learning fast. Shipping faster."
          copy="Product-minded engineering shaped through startup ownership, internships, and continuous hands-on building."
        />
        <div className="relative ml-2 border-l border-white/10 md:ml-8">
          {experiences.map((e, i) => (
            <Reveal
              key={e.role}
              delay={i * 0.1}
              className="relative pb-14 pl-8 md:pl-14"
            >
              <span
                className={cn(
                  "absolute -left-[7px] top-1 size-[13px] rounded-full border-2 border-ink bg-zinc-700",
                  e.active &&
                  "bg-emerald-400 shadow-[0_0_22px_rgba(52,211,153,.7)]",
                )}
              />
              <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr]">
                <div>
                  <div className="mb-2 text-xs font-medium uppercase tracking-[.18em] text-violet-400">
                    {e.date}
                  </div>
                  <h3 className="font-display text-2xl font-semibold">
                    {e.role}
                  </h3>
                  <div className="mt-1 text-sm text-zinc-500">{e.company}</div>
                </div>
                <div className="glass rounded-3xl p-6 md:p-8">
                  <p className="leading-7 text-zinc-300">{e.text}</p>
                  {e.bullets.length > 0 && (
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {e.bullets.map((b) => (
                        <div
                          key={b}
                          className="flex items-center gap-2 text-sm text-zinc-500"
                        >
                          <Check className="size-3 text-emerald-400" />
                          {b}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        id="projects"
        className="relative z-10 border-y border-white/[.06] bg-white/[.015] px-5 py-28 md:py-40"
      >
        <div className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Selected work"
            title="Built to solve real problems."
            copy="From startup infrastructure to wallet systems and distributed services—each project is a deeper engineering challenge."
          />
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {[
                "All",
                "Startup",
                "Full Stack",
                "Backend",
                "Frontend",
                "AI",
              ].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={cn(
                    "rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-500 transition",
                    filter === f &&
                    "border-violet-400/40 bg-violet-500/10 text-violet-200",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <label className="flex h-10 items-center gap-2 rounded-full border border-white/10 px-4">
              <Search className="size-3 text-zinc-600" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects"
                className="w-28 bg-transparent text-xs outline-none placeholder:text-zinc-700"
              />
            </label>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {filtered.map((p, i) =>
              "description" in p ? (
                <Fragment key={p.title}>
                {p.featured && (i === 0 || !isFeaturedProject(filtered[i - 1])) && (
                  <div className="col-span-full pt-2 text-xs font-semibold uppercase tracking-[.2em] text-violet-300">Featured | Resume projects</div>
                )}
                {!p.featured && (i === 0 || isFeaturedProject(filtered[i - 1])) && (
                  <div className="col-span-full pt-6 text-xs font-semibold uppercase tracking-[.2em] text-zinc-500">Other work</div>
                )}
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <TiltCard className={cn("glass group relative min-h-[460px] overflow-hidden rounded-[2rem] p-7 md:p-9", p.featured && "ring-1 ring-violet-400/20")}>
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br opacity-70",
                        p.gradient,
                      )}
                    />
                    <div
                      className="relative flex h-full flex-col"
                      style={{ transform: "translateZ(18px)" }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="font-display text-xs text-zinc-500">
                          PROJECT / {p.number}
                        </div>
                        {p.badge && (
                          <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[10px] uppercase tracking-wider text-violet-200">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <div className="my-10 grid size-16 place-items-center rounded-2xl border border-white/10 bg-white/[.06] font-display text-2xl text-violet-300 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Layers3 />
                      </div>
                      <h3 className="font-display text-3xl font-semibold tracking-tight">
                        {p.title}
                      </h3>
                      <p className="mt-4 max-w-lg leading-7 text-zinc-400">
                        {p.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/[.08] px-3 py-1 text-xs text-zinc-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-auto flex items-end justify-between pt-8">
                        <div className="hidden flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-600 sm:flex">
                          {p.features.slice(0, 3).map((f) => (
                            <span key={f}>· {f}</span>
                          ))}
                        </div>
                        {p.private ? (
                          <span className="ml-auto text-xs text-zinc-600">
                            Private repository
                          </span>
                        ) : p.repo ? (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View ${p.title} repository`}
                            className="ml-auto grid size-11 place-items-center rounded-full bg-white text-black transition group-hover:rotate-45"
                          >
                            <ArrowUpRight className="size-4" />
                          </a>
                        ) : (
                          <span className="ml-auto text-xs text-zinc-600">Repository link unavailable</span>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
                </Fragment>
              ) : (
                <Reveal key={p.title}>
                  <motion.a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${p.title} repository`}
                    whileHover={{ y: -5 }}
                    className="glass group flex min-h-56 flex-col rounded-3xl p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="grid size-11 place-items-center rounded-xl bg-white/10 font-display text-lg text-violet-300">
                        {p.icon}
                      </div>
                      <ArrowUpRight className="size-4 text-zinc-600 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                    </div>
                    <h3 className="mt-8 font-display text-xl font-semibold">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-500">{p.tech}</p>
                    <span className="mt-auto pt-5 text-[10px] uppercase tracking-wider text-zinc-600">
                      View repository · {p.type}
                    </span>
                  </motion.a>
                </Reveal>
              ),
            )}
          </div>
          {filtered.length === 0 && (
            <div className="py-20 text-center text-zinc-600">
              No project matches that search.
            </div>
          )}
        </div>
      </section>

      <section
        id="github"
        className="relative z-10 mx-auto max-w-7xl px-5 py-28 md:py-40"
      >
        <SectionTitle
          eyebrow="Open source"
          title="Code, consistency, curiosity."
          copy="A live glimpse into my public GitHub work and the technologies I spend time with."
        />
        <Reveal>
          <div className="gradient-border glass overflow-hidden rounded-[2rem] p-6 md:p-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="grid size-14 place-items-center rounded-2xl bg-white text-black">
                  <Github className="size-7" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">
                    @karthik7898
                  </h3>
                  <p className="text-sm text-zinc-500">
                    Building in public, one commit at a time.
                  </p>
                </div>
              </div>
              <Button variant="outline" asChild>
                <a
                  href="https://github.com/karthik7898"
                  target="_blank"
                  rel="noreferrer"
                >
                  View GitHub <ExternalLink className="size-4" />
                </a>
              </Button>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { v: repos ?? "—", l: "Public repositories" },
                { v: "Java", l: "Primary backend" },
                { v: "React", l: "Primary frontend" },
                { v: "2026", l: "Building now" },
              ].map((x) => (
                <div
                  key={x.l}
                  className="rounded-2xl border border-white/[.07] bg-black/20 p-5"
                >
                  <div className="font-display text-2xl font-semibold">
                    {x.v}
                  </div>
                  <div className="mt-1 text-xs text-zinc-600">{x.l}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-white/[.07] bg-black/20 p-5">
              <div className="mb-5 flex items-center justify-between text-xs text-zinc-600">
                <span>Contribution activity</span>
                <span>Live profile data</span>
              </div>
              <img
                src="https://ghchart.rshah.org/8b5cf6/karthik7898"
                alt="Karthikeya's GitHub contribution graph"
                className="block min-w-[720px] max-w-none opacity-80 grayscale-[.15]"
              />
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <img
                src="https://github-readme-stats.vercel.app/api?username=karthik7898&show_icons=true&hide_border=true&bg_color=00000000&title_color=c4b5fd&text_color=a1a1aa&icon_color=38bdf8"
                alt="GitHub stats"
                className="w-full rounded-2xl border border-white/[.07] bg-black/20"
              />
              <img
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=karthik7898&layout=compact&hide_border=true&bg_color=00000000&title_color=c4b5fd&text_color=a1a1aa"
                alt="Most used languages"
                className="w-full rounded-2xl border border-white/[.07] bg-black/20"
              />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative z-10 border-y border-white/[.06] bg-white/[.015] px-5 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Credentials" title="Always learning." />
            <div className="grid gap-3">
              {[
                "AWS Academy Graduate — Cloud Foundations",
                "Pearson MePro — Level 8 Advanced",
                "NPTEL — Software Project Management",
                "English — B2 CEFR",
              ].map((x, i) => (
                <Reveal key={x} delay={i * 0.05}>
                  <div className="glass flex items-center gap-4 rounded-2xl p-5">
                    <div className="grid size-10 place-items-center rounded-xl bg-violet-500/10">
                      <Award className="size-4 text-violet-300" />
                    </div>
                    <span className="text-sm text-zinc-300">{x}</span>
                    <ArrowUpRight className="ml-auto size-4 text-zinc-700" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="Milestones" title="Beyond the code." />
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  i: Terminal,
                  t: "Hackathon",
                  d: "National-level participant",
                },
                { i: BookOpen, t: "Paper", d: "Technical presentation" },
                {
                  i: BriefcaseBusiness,
                  t: "Startup",
                  d: "Product development",
                },
                { i: Code2, t: "Projects", d: "Multiple full-stack builds" },
              ].map(({ i: Icon, t, d }, n) => (
                <Reveal key={t} delay={n * 0.05}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass min-h-40 rounded-2xl p-5"
                  >
                    <Icon className="size-5 text-cyan-400" />
                    <div className="mt-8 font-display text-lg font-semibold">
                      {t}
                    </div>
                    <div className="mt-1 text-xs text-zinc-600">{d}</div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 mx-auto max-w-7xl px-5 py-28 md:py-40"
      >
        <SectionTitle
          eyebrow="Contact"
          title="Let’s build something remarkable."
          copy="Have a role, product idea, or engineering challenge in mind? My inbox is open."
        />
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal>
            <div className="glass flex h-full flex-col rounded-[2rem] p-7 md:p-9">
              <p className="leading-7 text-zinc-400">
                I&apos;m currently open to full-stack and Java backend
                opportunities, ambitious collaborations, and conversations with
                people building useful things.
              </p>
              <div className="mt-10 space-y-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(
                      "chukka.karthik2805@gmail.com",
                    );
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl border border-white/[.08] p-4 text-left text-sm text-zinc-300 hover:bg-white/[.04]"
                >
                  <Mail className="size-4 text-violet-400" />
                  <span className="truncate">chukka.karthik2805@gmail.com</span>
                  {copied ? (
                    <Check className="ml-auto size-4 text-emerald-400" />
                  ) : (
                    <Copy className="ml-auto size-4 text-zinc-600" />
                  )}
                </button>
                <a
                  href="https://github.com/karthik7898"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/[.08] p-4 text-sm text-zinc-300 hover:bg-white/[.04]"
                >
                  <Github className="size-4" />
                  github.com/karthik7898
                  <ArrowUpRight className="ml-auto size-4 text-zinc-600" />
                </a>
                <a
                  href="https://www.linkedin.com/in/chukka-karthikeya2805/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/[.08] p-4 text-sm text-zinc-300 hover:bg-white/[.04]"
                >
                  <Linkedin className="size-4 text-blue-400" />
                  LinkedIn
                  <ArrowUpRight className="ml-auto size-4 text-zinc-600" />
                </a>
              </div>
              <div className="mt-auto pt-12 text-xs text-zinc-600">
                <CircleDot className="mr-2 inline size-3 text-emerald-400" />
                Usually responds within 24 hours
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <form onSubmit={send} className="glass rounded-[2rem] p-7 md:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-xs text-zinc-500">
                  Your name
                  <input
                    required
                    name="from_name"
                    placeholder="Jane Smith"
                    className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-violet-400/50"
                  />
                </label>
                <label className="text-xs text-zinc-500">
                  Email address
                  <input
                    required
                    type="email"
                    name="reply_to"
                    placeholder="jane@company.com"
                    className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-violet-400/50"
                  />
                </label>
              </div>
              <label className="mt-5 block text-xs text-zinc-500">
                What are you working on?
                <textarea
                  required
                  name="message"
                  rows={6}
                  placeholder="Tell me about the opportunity or idea…"
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-white outline-none transition focus:border-violet-400/50"
                />
              </label>
              {contactError && <p role="alert" className="mt-4 text-sm text-rose-300">{contactError}</p>}
              {sent && <p role="status" className="mt-4 text-sm text-emerald-300">Message sent successfully.</p>}
              <Button
                type="submit"
                disabled={sending}
                className="mt-5 w-full sm:w-auto"
              >
                {sent ? (
                  <>
                    <Check className="size-4" /> Message ready
                  </>
                ) : sending ? (
                  "Sending…"
                ) : (
                  <>
                    Send message <Send className="size-4" />
                  </>
                )}
              </Button>
            </form>
          </Reveal>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[.06] px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} Karthikeya Chukka. Designed &
            engineered with intent.
          </div>
          <div className="flex gap-5">
            <a
              href="mailto:chukka.karthik2805@gmail.com"
              className="hover:text-white"
            >
              Email
            </a>
            <a
              href="https://github.com/karthik7898"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a
              href="#home"
              className="flex items-center gap-1 hover:text-white"
            >
              Back to top <ArrowDown className="size-3 rotate-180" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
