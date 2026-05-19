import Lenis from 'lenis';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Braces,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Orbit,
  Server,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const HeroScene = lazy(() => import('./HeroScene'));

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Experience', to: '/experience' },
  { label: 'Lab', to: '/lab' },
  { label: 'Contact', to: '/contact' },
];

const projects = [
  {
    title: 'Task Manager Dashboard',
    type: 'Frontend system',
    year: '2026',
    github: 'https://github.com/hamza-sheikh4/Task-Manager',
    color: '#ff5b2e',
    tags: ['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Radix UI', 'React Query'],
    summary:
      'A modern productivity dashboard built with React, TypeScript, Vite, Tailwind CSS, Radix UI, Framer Motion, React Query, React Hook Form, Zod, Recharts, and testing tools.',
  },
  {
    title: 'Admin Panel Backend',
    type: 'API architecture',
    year: '2025',
    github: 'https://github.com/hamza-sheikh4/AdminPanel-Task-Backend',
    color: '#00c2a8',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe', 'Socket.io'],
    summary:
      'A Node.js and Express backend with authentication, MongoDB/Mongoose, JWT, bcrypt, file uploads, email handling, Stripe integration, Socket.io, MinIO, and API structure.',
  },
  {
    title: 'Expense Tracker',
    type: 'Finance UI',
    year: '2025',
    github: 'https://github.com/hamza-sheikh4/Expense-Tracker',
    color: '#b8f442',
    tags: ['React', 'Redux Toolkit', 'Tailwind CSS', 'JSON Server'],
    summary:
      'A React finance tracking app using Redux Toolkit, React Redux, JSON Server, Tailwind CSS, and local API-style data handling.',
  },
  {
    title: 'Modern Landing Page',
    type: 'Responsive interface',
    year: '2024',
    github: 'https://github.com/hamza-sheikh4/landing-page-react',
    color: '#6d5dfc',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Responsive UI'],
    summary: 'A responsive marketing landing page built with React, Vite, Tailwind CSS, and GitHub Pages deployment.',
  },
  {
    title: 'Employee Management',
    type: 'CRUD workflow',
    year: '2024',
    github: 'https://github.com/hamza-sheikh4/Employee-Management',
    color: '#f7c948',
    tags: ['React', 'CRUD', 'Axios', 'React Router', 'JSON Server'],
    summary: 'A CRUD employee management app built with React, React Router, Axios, JSON Server, and SweetAlert2.',
  },
];

const experience = [
  {
    company: 'Proc8',
    role: 'Associate Software Engineer',
    period: 'April 2026 - Present',
    location: 'Lahore, Punjab, Pakistan',
    focus: 'Prisma ORM, PostgreSQL, scalable backend/data systems',
  },
  {
    company: 'CrocsZone',
    role: 'Frontend Developer',
    period: 'June 2025 - January 2026',
    location: 'Pakistan',
    focus: 'Next.js and React Native',
  },
  {
    company: 'CrocsZone',
    role: 'React Native Intern',
    period: 'February 2025 - May 2025',
    location: 'Pakistan',
    focus: 'Next.js and React Native',
  },
  {
    company: 'Trimatic Solutions',
    role: 'Frontend Web Developer',
    period: 'June 2024 - December 2024',
    location: 'Islamabad, Pakistan - Hybrid',
    focus: 'Frontend web interfaces and responsive product UI',
  },
  {
    company: 'Vvork',
    role: 'MERN Stack',
    period: '2023 - 2024',
    location: 'Pakistan',
    focus: 'React frontend and Node.js/Express/MongoDB backend development',
  },
];

const education = [
  {
    org: 'Vvork',
    period: 'January 2023 - January 2024',
    focus: 'Frontend Development, Web Development',
  },
  {
    org: 'Blank Slate Technology Pvt. Ltd.',
    period: 'October 2022 - February 2023',
    focus: 'Development, Computer Software Engineering, HTML',
  },
];

const stackGroups = [
  {
    icon: Code2,
    title: 'Frontend',
    items: ['React', 'Next.js', 'React Native', 'Tailwind CSS', 'Shadcn UI', 'MUI'],
  },
  {
    icon: Server,
    title: 'Backend',
    items: ['Node.js', 'Express', 'Prisma', 'PostgreSQL', 'MongoDB', 'JWT'],
  },
  {
    icon: Database,
    title: 'State + Data',
    items: ['TanStack Query', 'Redux Toolkit', 'RTK Query', 'API architecture'],
  },
  {
    icon: Bot,
    title: 'Automation',
    items: ['Puppeteer', 'Cheerio', 'Scraping', 'AEO scoring', 'Data extraction'],
  },
  {
    icon: Orbit,
    title: 'Motion',
    items: ['Framer Motion', 'GSAP', 'ScrollTrigger', 'Three.js', 'React Three Fiber'],
  },
  {
    icon: Smartphone,
    title: 'Mobile',
    items: ['React Native', 'Mobile UI', 'API integration', 'Responsive systems'],
  },
];

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.075,
      smoothWheel: true,
      syncTouch: true,
      wheelMultiplier: 0.85,
    });

    lenis.on('scroll', ScrollTrigger.update);
    return () => lenis.destroy();
  }, []);

  return null;
}

function CursorField() {
  const x = useMotionValue(-120);
  const y = useMotionValue(-120);
  const springX = useSpring(x, { stiffness: 360, damping: 34, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 360, damping: 34, mass: 0.4 });

  useEffect(() => {
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 20);
      y.set(event.clientY - 20);
    };

    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return <motion.div className="cursor-field" style={{ x: springX, y: springY }} aria-hidden="true" />;
}

function ScrollMeter() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 130, damping: 28, mass: 0.22 });

  return <motion.div className="scroll-meter" style={{ scaleX }} aria-hidden="true" />;
}

function AmbientField() {
  return (
    <div className="ambient-field" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, index) => (
        <motion.span
          key={index}
          className="ambient-beam"
          animate={{
            x: [0, index % 2 ? -90 : 110, 0],
            y: [0, index % 3 ? 70 : -80, 0],
            rotate: [index * 12, index * 12 + 28, index * 12],
            opacity: [0.12, 0.42, 0.16],
          }}
          transition={{
            duration: 8 + index * 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
      <motion.div
        className="scan-disc"
        animate={{ rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ rotate: { duration: 28, repeat: Infinity, ease: 'linear' }, scale: { duration: 5, repeat: Infinity } }}
      />
    </div>
  );
}

function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="loader"
          initial={{ clipPath: 'inset(0 0 0 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.86, ease: [0.22, 1, 0.36, 1] }}
          />
          <strong>Sheikh Hamza</strong>
          <p>portfolio system loading</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Shell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    window.setTimeout(() => ScrollTrigger.refresh(), 80);
  }, [location.pathname]);

  return (
    <>
      <SmoothScroll />
      <CursorField />
      <ScrollMeter />
      <AmbientField />
      <Loader />
      <Suspense fallback={<div className="scene-fallback" />}>
        <HeroScene />
      </Suspense>

      <header className="topbar">
        <NavLink className="identity" to="/">
          <Sparkles size={18} />
          <span>Sheikh Hamza</span>
        </NavLink>
        <nav className={open ? 'is-open' : ''}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="menu-button" type="button" aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

function Page({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.main
      className={`page ${className}`}
      initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -30, filter: 'blur(12px)' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}

function Home() {
  const cards = ['React / Next.js', 'Node / Express', 'PostgreSQL / Prisma', 'Puppeteer / Cheerio'];

  return (
    <Page className="home-page">
      <section className="hero-grid">
        <div className="hero-copy-block">
          <motion.p className="kicker" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Lahore, Punjab, Pakistan
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Full-stack engineer building animated interfaces and data-heavy products.
          </motion.h1>
          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            I build sharp, responsive, maintainable applications using React, Next.js, Node.js, Express, MongoDB,
            PostgreSQL, Prisma, React Native, Tailwind CSS, Framer Motion, Shadcn UI, and modern API architecture.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
            <NavLink className="magnetic-link primary" to="/work">
              Selected work
              <ArrowDownRight size={18} />
            </NavLink>
            <NavLink className="magnetic-link" to="/contact">
              Contact
              <ArrowUpRight size={18} />
            </NavLink>
          </motion.div>
        </div>

        <div className="hero-orbit-ui" aria-hidden="true">
          {cards.map((card, index) => (
          <motion.div
            className="orbit-chip"
            key={card}
              animate={{
                y: [0, index % 2 ? -24 : 24, 0],
                rotate: [0, index % 2 ? 5 : -5, 0],
                boxShadow: [
                  '0 0 0 rgba(75,224,198,0)',
                  '0 0 42px rgba(75,224,198,0.28)',
                  '0 0 0 rgba(75,224,198,0)',
                ],
              }}
              transition={{ duration: 3.7 + index * 0.45, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{card}</strong>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="intro-band">
        <p>
          I build high-performance web and mobile applications with clean architecture, scalable frontend systems,
          AI-powered tools, and automated data extraction workflows.
        </p>
      </section>
    </Page>
  );
}

function Work() {
  const railRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!railRef.current) return undefined;

    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.work-card');
      gsap.to(cards, {
        xPercent: -100 * (cards.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: '.work-pin',
          pin: true,
          scrub: 0.8,
          end: () => `+=${window.innerWidth * (cards.length - 1.15)}`,
        },
      });
    }, railRef);

    return () => context.revert();
  }, []);

  return (
    <Page className="work-page">
      <section className="page-hero compact">
        <p className="kicker">Selected Work</p>
        <h1>Projects arranged as a horizontal motion wall.</h1>
      </section>

      <section ref={railRef} className="work-pin">
        <div className="work-rail">
          {projects.map((project, index) => (
            <motion.article
              className="work-card"
              key={project.title}
              style={{ '--accent': project.color } as CSSProperties}
              whileHover={{ y: -18, rotate: index % 2 ? -1.8 : 1.8, scale: 1.025 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <div>
                <span>{project.year}</span>
                <small>{project.type}</small>
              </div>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <div className="tag-cloud">
                {project.tags.map((tag) => (
                  <i key={tag}>{tag}</i>
                ))}
              </div>
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={18} />
              </a>
              <b>{String(index + 1).padStart(2, '0')}</b>
            </motion.article>
          ))}
        </div>
      </section>
    </Page>
  );
}

function Experience() {
  return (
    <Page className="experience-page">
      <section className="page-hero compact">
        <p className="kicker">Experience</p>
        <h1>A diagonal career timeline across frontend, MERN, mobile, and backend data systems.</h1>
      </section>

      <section className="timeline-canvas">
        {experience.map((item, index) => (
          <motion.article
            className="timeline-card"
            key={`${item.company}-${item.period}`}
            initial={{ opacity: 0, x: index % 2 ? 80 : -80, rotate: index % 2 ? 3 : -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{item.period}</span>
            <h2>{item.company}</h2>
            <strong>{item.role}</strong>
            <p>{item.location}</p>
            <small>{item.focus}</small>
          </motion.article>
        ))}
      </section>

      <section className="education-strip">
        {education.map((item) => (
          <article key={item.org}>
            <GraduationIcon />
            <h3>{item.org}</h3>
            <span>{item.period}</span>
            <p>{item.focus}</p>
          </article>
        ))}
      </section>
    </Page>
  );
}

function GraduationIcon() {
  return (
    <span className="custom-icon">
      <Braces size={22} />
    </span>
  );
}

function Lab() {
  return (
    <Page className="lab-page">
      <section className="page-hero compact">
        <p className="kicker">Stack Lab</p>
        <h1>Animated technical map for frontend, backend, mobile, data, and motion systems.</h1>
      </section>

      <section className="stack-galaxy">
        {stackGroups.map((group, index) => {
          const Icon = group.icon;
          return (
            <motion.article
              className="stack-node"
              key={group.title}
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -12, rotate: index % 2 ? -2 : 2 }}
            >
              <Icon size={28} />
              <h2>{group.title}</h2>
              <div>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </section>

      <section className="automation-panel">
        <div>
          <p className="kicker">Data extraction</p>
          <h2>AI-powered and automated competitor analysis workflows.</h2>
        </div>
        <p>
          Puppeteer and Cheerio workflows for scraping, analyzing, and scoring competitor landscapes for AEO and business
          intelligence use cases.
        </p>
      </section>
    </Page>
  );
}

function Contact() {
  const contacts = [
    { icon: Mail, label: 'Email', value: 'hamza.munir122144@gmail.com', href: 'mailto:hamza.munir122144@gmail.com' },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'sheikh-hamza-ahmed',
      href: 'https://www.linkedin.com/in/sheikh-hamza-ahmed-a94866254/',
    },
    { icon: Github, label: 'GitHub', value: 'hamza-sheikh4', href: 'https://github.com/hamza-sheikh4' },
  ];

  return (
    <Page className="contact-page">
      <section className="contact-hero">
        <div>
          <p className="kicker">Contact</p>
          <h1>Let’s build animated interfaces, full-stack products, or data extraction systems.</h1>
          <p className="lead">Full-Stack Engineer | React, Next.js, Node.js | AI-Powered Web Apps & Data Extraction.</p>
        </div>
        <aside>
          <MapPin size={22} />
          <span>Lahore, Punjab, Pakistan</span>
        </aside>
      </section>

      <section className="contact-cards">
        {contacts.map((contact) => {
          const Icon = contact.icon;
          return (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
              whileHover={{ y: -16, rotate: -2, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
            >
              <Icon size={28} />
              <span>{contact.label}</span>
              <strong>{contact.value}</strong>
              <ArrowUpRight size={20} />
            </motion.a>
          );
        })}
      </section>
    </Page>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
