import { useEffect, useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight,
  FaFacebookF,
  FaGithub,
  FaGraduationCap,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaMoon,
  FaPhone,
  FaSun,
  FaCode,
  FaBrain,
  FaStar,
  FaRocket,
} from 'react-icons/fa6';
import { MdEmail, MdRocketLaunch, MdMenu, MdClose } from 'react-icons/md';
import profileImage from './assets/profile.jpg';
import rsgsSchoolLogo from './assets/education/rsgs-school-logo.jpg';
import hitLogo from './assets/education/hit-logo.png';
import bazaarlink from './assets/projects/bazaarlink.png';
import projectRestaurant from './assets/projects/restaurent.png';


/* ─────────────────────────────── DATA ─────────────────────────────── */
const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const skills = [
  { name: 'HTML & CSS', value: 90, color: '#f97316' },
  { name: 'JavaScript', value: 72, color: '#eab308' },
  { name: 'React.js', value: 65, color: '#38bdf8' },
  { name: 'Python', value: 70, color: '#4ade80' },
  { name: 'Java', value: 78, color: '#f43f5e' },
  { name: 'Machine Learning', value: 62, color: '#a78bfa' },
  { name: 'Data Structures', value: 68, color: '#fb923c' },
];

const techBadges = [
  { name: 'HTML5', bg: '#f97316', icon: '🌐' },
  { name: 'CSS3', bg: '#3b82f6', icon: '🎨' },
  { name: 'JavaScript', bg: '#eab308', icon: '⚡' },
  { name: 'React', bg: '#38bdf8', icon: '⚛️' },
  { name: 'Python', bg: '#22c55e', icon: '🐍' },
  { name: 'Java', bg: '#f43f5e', icon: '☕' },
  { name: 'TailwindCSS', bg: '#06b6d4', icon: '💨' },
  { name: 'GitHub', bg: '#6366f1', icon: '🐙' },
  { name: 'Linux', bg: '#f59e0b', icon: '🐧' },
  { name: 'Shell', bg: '#10b981', icon: '🖥️' },
  { name: 'ML / AI', bg: '#a78bfa', icon: '🤖' },
  { name: 'C / C++', bg: '#fb923c', icon: '⚙️' },
];

const education = [
  {
    title: 'Matriculation',
    institute: 'Rajkumari Santanamoyee Girls High School',
    years: '2011 – 2023',
    detail: 'Built a strong academic foundation across science and mathematics, developing discipline and curiosity that continues to guide my learning journey.',
    logo: rsgsSchoolLogo,
    badge: '10th Board',
    color: '#f43f5e',
  },
  {
    title: 'Higher Secondary',
    institute: 'Rajkumari Santanamoyee Girls High School',
    years: '2021 – 2023',
    detail: 'Chose the science stream with a focus on Mathematics and Computer Science. This phase gave me clarity, direction, and my first real taste of programming.',
    logo: rsgsSchoolLogo,
    badge: '12th Board',
    color: '#f97316',
  },
  {
    title: 'B.Tech in CSE',
    institute: 'Haldia Institute of Technology',
    years: '2023 – 2027',
    detail: 'Currently pursuing my Bachelor\'s in Computer Science & Engineering. Deeply engaged with algorithms, software development, web technologies, and AI/ML research.',
    logo: hitLogo,
    badge: 'In Progress',
    color: '#6366f1',
  },
];

const projects = [
 {
  name: 'BazaarLink',
  image: bazaarlink,
  desc: 'A smart B2B marketplace that connects vendors with nearby sellers for bulk ordering, real-time price comparison, and efficient supply chain management.',
  tags: ['React', 'Firebase', 'Tailwind'],
  color: '#38bdf8',
  github: 'https://github.com/Ankita-Payal/BazaarLink.git',
},
{
  name: 'Restaurant Landing Page',
  image: projectRestaurant, // replace with your actual imported image variable
  desc: 'A modern and responsive restaurant landing page built using HTML, CSS, and JavaScript, featuring a clean UI, promotional banners, and smooth navigation.',
  tags: ['HTML', 'CSS', 'JavaScript'],
  color: '#22c55e',
  github: 'https://github.com/Ankita-Payal/Restaurent.git',
}
];

const roles = ['Web Developer', 'CSE Student', 'Problem Solver', 'Creative Coder', 'Space Enthusiast'];

const stats = [
  { value: '4+', label: 'Projects Built', icon: <FaRocket /> },
  { value: '7+', label: 'Technologies', icon: <FaCode /> },
  { value: '2+', label: 'Years Coding', icon: <FaStar /> },
  { value: '100%', label: 'Dedication', icon: <FaBrain /> },
];

/* ─────────────────────────── HELPERS ──────────────────────────── */
function SectionTitle({ icon, label, title }) {
  return (
    <div className="mb-16 text-center">
      <span className="section-badge">
        {icon}
        {label}
      </span>
      <h2 className="section-heading">{title}</h2>
    </div>
  );
}

/* ──────────────────────────── APP ──────────────────────────────── */
export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const s = localStorage.getItem('theme');
    if (s === 'light' || s === 'dark') return s;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const prefersReducedMotion = useReducedMotion();

  /* Role cycling */
  useEffect(() => {
    const t = setInterval(() => setRoleIndex((p) => (p + 1) % roles.length), 2200);
    return () => clearInterval(t);
  }, []);

  /* Theme */
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  /* Active nav on scroll */
  useEffect(() => {
    const handler = () => {
      const sections = ['home', 'skills', 'education', 'projects', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveSection(id); break; }
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        :root {
          --brand: #6366f1;
          --brand2: #f43f5e;
          --brand3: #f97316;
          --surface: #ffffff;
          --surface2: #f8fafc;
          --surface3: #f1f5f9;
          --border: rgba(15,23,42,0.08);
          --text: #0f172a;
          --text2: #475569;
          --text3: #94a3b8;
          --shadow: 0 4px 24px rgba(15,23,42,0.08);
          --shadow-lg: 0 20px 60px rgba(15,23,42,0.12);
          --radius: 20px;
        }
        .dark {
          --surface: #0d0d14;
          --surface2: #12121e;
          --surface3: #1a1a2e;
          --border: rgba(255,255,255,0.07);
          --text: #f8fafc;
          --text2: #94a3b8;
          --text3: #475569;
          --shadow: 0 4px 24px rgba(0,0,0,0.4);
          --shadow-lg: 0 20px 60px rgba(0,0,0,0.6);
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        html { scroll-behavior: smooth; }

        body {
          font-family: 'DM Sans', sans-serif;
          background: var(--surface);
          color: var(--text);
          min-height: 100vh;
          overflow-x: hidden;
          transition: background 0.3s, color 0.3s;
        }

        .font-display { font-family: 'Bricolage Grotesque', sans-serif; }

        /* ── NAV ── */
        .navbar {
          position: sticky; top: 0; z-index: 100;
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          transition: background 0.3s;
        }
        .nav-inner {
          max-width: 1200px; margin: 0 auto;
          padding: 0 24px; height: 68px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .logo {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 1.35rem; font-weight: 800; color: var(--text);
          display: flex; align-items: center; gap: 10px; text-decoration: none;
        }
        .logo-mark {
          width: 38px; height: 38px; border-radius: 10px;
          background: linear-gradient(135deg, var(--brand), var(--brand2));
          display: flex; align-items: center; justify-content: center;
          font-size: 0.9rem; font-weight: 900; color: #fff;
          letter-spacing: -1px; flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(99,102,241,0.35);
        }
        .nav-links { display: flex; align-items: center; gap: 6px; }
        .nav-link {
          padding: 8px 16px; border-radius: 50px; font-size: 0.875rem;
          font-weight: 500; color: var(--text2); cursor: pointer;
          text-decoration: none; transition: all 0.2s;
          border: 1px solid transparent;
        }
        .nav-link:hover { color: var(--text); background: var(--surface3); }
        .nav-link.active {
          color: var(--brand); background: rgba(99,102,241,0.1);
          border-color: rgba(99,102,241,0.2);
        }
        .nav-right { display: flex; align-items: center; gap: 10px; }
        .icon-btn {
          width: 38px; height: 38px; border-radius: 10px;
          border: 1px solid var(--border); background: var(--surface2);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; color: var(--text2); transition: all 0.2s;
          font-size: 1rem;
        }
        .icon-btn:hover { color: var(--brand); background: var(--surface3); }
        .hamburger { display: none; }
        @media (max-width: 768px) {
          .nav-links { display: none; }
          .hamburger { display: flex; }
        }

        /* ── MOBILE MENU ── */
        .mobile-menu {
          position: fixed; inset: 0; z-index: 200;
          background: var(--surface);
          display: flex; flex-direction: column;
          padding: 24px;
        }
        .mobile-menu-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 40px;
        }
        .mobile-nav-link {
          display: block; padding: 16px 0;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 2rem; font-weight: 700; color: var(--text);
          text-decoration: none; border-bottom: 1px solid var(--border);
          transition: color 0.2s;
        }
        .mobile-nav-link:hover { color: var(--brand); }

        /* ── LAYOUT ── */
        .wrapper { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
        .section { padding: 100px 0; }

        /* ── HERO ── */
        .hero {
          min-height: calc(100vh - 68px);
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 60px; align-items: center;
          padding: 60px 0;
        }
        @media (max-width: 900px) {
          .hero { grid-template-columns: 1fr; gap: 40px; padding: 40px 0; }
          .hero-image-col { order: -1; }
        }
        .hero-tag {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 18px; border-radius: 50px;
          border: 1px solid var(--border); background: var(--surface2);
          font-size: 0.8rem; font-weight: 600; color: var(--text2);
          letter-spacing: 0.05em; text-transform: uppercase;
          margin-bottom: 24px;
        }
        .hero-tag-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #22c55e; flex-shrink: 0;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); }
          50% { box-shadow: 0 0 0 6px rgba(34,197,94,0); }
        }
        .hero-name {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(2.8rem, 6vw, 5rem);
          font-weight: 800; line-height: 1.05;
          color: var(--text); margin-bottom: 16px;
        }
        .hero-name span {
          background: linear-gradient(135deg, var(--brand), var(--brand2));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-role {
          font-size: clamp(1.1rem, 2.5vw, 1.4rem);
          font-weight: 500; color: var(--text2); margin-bottom: 24px;
          min-height: 2em;
        }
        .hero-role strong { color: var(--brand); font-weight: 700; }
        .hero-bio {
          font-size: 1.05rem; line-height: 1.8;
          color: var(--text2); margin-bottom: 36px; max-width: 500px;
        }
        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 28px; border-radius: 14px;
          background: linear-gradient(135deg, var(--brand), var(--brand2));
          color: #fff; font-weight: 700; font-size: 0.95rem;
          text-decoration: none; transition: all 0.25s;
          box-shadow: 0 8px 24px rgba(99,102,241,0.3);
          border: none; cursor: pointer;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(99,102,241,0.4);
        }
        .btn-outline {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 28px; border-radius: 14px;
          border: 1.5px solid var(--border); background: var(--surface2);
          color: var(--text); font-weight: 600; font-size: 0.95rem;
          text-decoration: none; transition: all 0.25s; cursor: pointer;
        }
        .btn-outline:hover { border-color: var(--brand); color: var(--brand); background: var(--surface3); }

        /* ── HERO IMAGE ── */
        .hero-img-wrap {
          position: relative; width: 100%; max-width: 440px; margin: 0 auto;
        }
        .hero-img-ring {
          position: absolute; inset: -12px; border-radius: 36px;
          border: 2px solid transparent;
          background: linear-gradient(var(--surface), var(--surface)) padding-box,
                      linear-gradient(135deg, var(--brand), var(--brand2), var(--brand3)) border-box;
        }
        .hero-img {
          width: 100%; border-radius: 28px;
          aspect-ratio: 3/4; object-fit: cover; object-position: top;
          position: relative; z-index: 1;
          box-shadow: var(--shadow-lg);
        }
        .hero-chip {
          position: absolute; z-index: 2;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: 14px; padding: 10px 16px;
          box-shadow: var(--shadow);
        }
        .hero-chip-title { font-weight: 700; font-size: 0.85rem; color: var(--text); }
        .hero-chip-sub { font-size: 0.75rem; color: var(--text2); margin-top: 2px; }
        .chip-bottom-left { bottom: -12px; left: -16px; }
        .chip-top-right { top: 20px; right: -16px; }
        @media (max-width: 600px) {
          .chip-bottom-left { left: 12px; bottom: 12px; }
          .chip-top-right { right: 12px; top: 12px; }
        }

        /* ── STATS ── */
        .stats-row {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 16px; padding: 40px 0;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          margin: 0 0 100px;
        }
        @media (max-width: 640px) {
          .stats-row { grid-template-columns: repeat(2, 1fr); }
        }
        .stat-card {
          text-align: center; padding: 28px 16px;
          border-radius: var(--radius); background: var(--surface2);
          border: 1px solid var(--border); transition: all 0.25s;
        }
        .stat-card:hover {
          border-color: rgba(99,102,241,0.3);
          box-shadow: 0 8px 24px rgba(99,102,241,0.1);
          transform: translateY(-4px);
        }
        .stat-icon {
          font-size: 1.4rem; color: var(--brand);
          margin-bottom: 8px; display: block;
        }
        .stat-value {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 2.2rem; font-weight: 800; color: var(--text);
          line-height: 1;
        }
        .stat-label { font-size: 0.8rem; color: var(--text3); margin-top: 4px; font-weight: 500; }

        /* ── SECTION TITLE ── */
        .section-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 18px; border-radius: 50px;
          border: 1px solid var(--border); background: var(--surface2);
          font-size: 0.78rem; font-weight: 700; color: var(--text2);
          letter-spacing: 0.1em; text-transform: uppercase;
          margin-bottom: 16px;
        }
        .section-heading {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800;
          color: var(--text); line-height: 1.1;
        }
        .section-heading em {
          font-style: normal;
          background: linear-gradient(135deg, var(--brand), var(--brand2));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── SKILLS ── */
        .skills-grid { display: grid; grid-template-columns: 3fr 2fr; gap: 24px; }
        @media (max-width: 900px) { .skills-grid { grid-template-columns: 1fr; } }
        .card {
          background: var(--surface2); border: 1px solid var(--border);
          border-radius: 24px; padding: 32px;
          transition: box-shadow 0.3s;
        }
        .card:hover { box-shadow: var(--shadow-lg); }
        .skill-row { margin-bottom: 22px; }
        .skill-row:last-child { margin-bottom: 0; }
        .skill-meta {
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: 8px; font-size: 0.9rem; font-weight: 600; color: var(--text);
        }
        .skill-pct { font-size: 0.8rem; color: var(--text2); }
        .skill-track {
          height: 8px; background: var(--surface3); border-radius: 50px; overflow: hidden;
        }
        .skill-fill {
          height: 100%; border-radius: 50px;
          transition: width 1s cubic-bezier(0.4,0,0.2,1);
        }
        .badges-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;
        }
        .tech-badge {
          display: flex; flex-direction: column; align-items: center;
          gap: 6px; padding: 14px 8px; border-radius: 14px;
          background: var(--surface3); border: 1px solid var(--border);
          font-size: 0.72rem; font-weight: 700; color: var(--text2);
          text-align: center; transition: all 0.25s; cursor: default;
        }
        .tech-badge:hover {
          transform: translateY(-4px); color: var(--text);
          background: var(--surface2); box-shadow: var(--shadow);
        }
        .tech-badge-emoji { font-size: 1.6rem; }

        /* ── EDUCATION ── */
        .edu-list { display: flex; flex-direction: column; gap: 24px; max-width: 800px; margin: 0 auto; }
        .edu-card {
          background: var(--surface2); border: 1px solid var(--border);
          border-radius: 24px; padding: 28px 32px;
          display: grid; grid-template-columns: auto 1fr; gap: 20px; align-items: start;
          transition: all 0.3s; position: relative; overflow: hidden;
        }
        .edu-card::before {
          content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px;
          background: linear-gradient(180deg, var(--brand), var(--brand2));
          border-radius: 4px 0 0 4px;
        }
        .edu-card:hover { box-shadow: var(--shadow-lg); transform: translateX(4px); }
        .edu-logo {
          width: 60px; height: 60px; border-radius: 14px;
          object-fit: contain; background: #fff;
          padding: 6px; border: 1px solid var(--border); flex-shrink: 0;
        }
        .edu-badge {
          display: inline-block; padding: 4px 12px; border-radius: 50px;
          font-size: 0.7rem; font-weight: 700; color: #fff;
          margin-bottom: 8px;
        }
        .edu-title {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 1.3rem; font-weight: 800; color: var(--text); margin-bottom: 4px;
        }
        .edu-school { font-size: 0.85rem; font-weight: 600; color: var(--brand); margin-bottom: 4px; }
        .edu-years { font-size: 0.8rem; color: var(--text3); margin-bottom: 10px; }
        .edu-detail { font-size: 0.9rem; line-height: 1.7; color: var(--text2); }

        /* ── PROJECTS ── */
        .projects-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
        @media (max-width: 700px) { .projects-grid { grid-template-columns: 1fr; } }
        .project-card {
          background: var(--surface2); border: 1px solid var(--border);
          border-radius: 24px; overflow: hidden;
          transition: all 0.35s; cursor: default;
        }
        .project-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-8px); }
        .project-img-wrap { position: relative; height: 220px; overflow: hidden; }
        .project-img {
          width: 100%; height: 100%; object-fit: cover;
          transition: transform 0.5s ease;
        }
        .project-card:hover .project-img { transform: scale(1.06); }
        .project-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.55), transparent);
        }
        .project-tags {
          position: absolute; top: 14px; left: 14px;
          display: flex; gap: 6px; flex-wrap: wrap;
        }
        .tag {
          padding: 4px 10px; border-radius: 50px; font-size: 0.7rem; font-weight: 700;
          background: rgba(255,255,255,0.2); color: #fff;
          backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.25);
        }
        .project-body { padding: 22px 24px; }
        .project-name {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 1.25rem; font-weight: 800; color: var(--text); margin-bottom: 8px;
        }
        .project-desc { font-size: 0.88rem; line-height: 1.7; color: var(--text2); }
        .project-link {
          display: inline-flex; align-items: center; gap: 6px;
          margin-top: 14px; font-size: 0.82rem; font-weight: 700;
          color: var(--brand); text-decoration: none; transition: gap 0.2s;
        }
        .project-link:hover { gap: 10px; }

        /* ── CONTACT ── */
        .contact-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 24px; }
        @media (max-width: 800px) { .contact-grid { grid-template-columns: 1fr; } }
        .contact-info h3 {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 1.5rem; font-weight: 800; color: var(--text); margin-bottom: 12px;
        }
        .contact-info p { font-size: 0.95rem; line-height: 1.8; color: var(--text2); margin-bottom: 28px; }
        .contact-row {
          display: flex; align-items: center; gap: 14px; margin-bottom: 16px;
        }
        .contact-icon {
          width: 42px; height: 42px; border-radius: 12px; flex-shrink: 0;
          background: linear-gradient(135deg, var(--brand), var(--brand2));
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; color: #fff;
        }
        .contact-label { font-size: 0.75rem; font-weight: 600; color: var(--text3); text-transform: uppercase; letter-spacing: 0.05em; }
        .contact-val { font-size: 0.9rem; font-weight: 600; color: var(--text); }
        .socials { display: flex; gap: 10px; margin-top: 28px; flex-wrap: wrap; }
        .social-btn {
          width: 44px; height: 44px; border-radius: 12px;
          background: var(--surface3); border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; color: var(--text2); text-decoration: none;
          transition: all 0.25s;
        }
        .social-btn:hover { background: var(--brand); color: #fff; border-color: var(--brand); transform: translateY(-3px); }

        /* ── FORM ── */
        .form-group { margin-bottom: 16px; }
        .form-input {
          width: 100%; padding: 14px 18px; border-radius: 14px;
          border: 1.5px solid var(--border); background: var(--surface);
          color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
          transition: border-color 0.2s, box-shadow 0.2s;
          outline: none;
        }
        .form-input::placeholder { color: var(--text3); }
        .form-input:focus {
          border-color: var(--brand);
          box-shadow: 0 0 0 4px rgba(99,102,241,0.1);
        }
        textarea.form-input { resize: vertical; min-height: 130px; }

        /* ── FOOTER ── */
        .footer {
          border-top: 1px solid var(--border); padding: 32px 24px;
          text-align: center; color: var(--text3); font-size: 0.85rem;
        }
        .footer strong { color: var(--text2); }

        /* ── BG DECORATIONS ── */
        .bg-blob {
          position: fixed; pointer-events: none; z-index: -1;
          border-radius: 50%; filter: blur(80px); opacity: 0.12;
        }
        .dark .bg-blob { opacity: 0.07; }
        .blob-1 {
          width: 600px; height: 600px; top: -200px; right: -200px;
          background: radial-gradient(circle, var(--brand), transparent);
        }
        .blob-2 {
          width: 500px; height: 500px; bottom: 200px; left: -200px;
          background: radial-gradient(circle, var(--brand2), transparent);
        }

        /* ── GRADIENT LINE ── */
        .gradient-line {
          height: 2px; width: 80px; border-radius: 2px;
          background: linear-gradient(90deg, var(--brand), var(--brand2));
          margin: 16px auto 0;
        }
      `}</style>

      {/* BG blobs */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="mobile-menu-header">
              <a className="logo" href="#home" onClick={() => setMenuOpen(false)}>
                <span className="logo-mark">AR</span>
                Ankita Roy
              </a>
              <button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <MdClose />
              </button>
            </div>
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="mobile-nav-link"
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── NAVBAR ── */}
      <header className="navbar">
        <div className="nav-inner">
          <a className="logo" href="#home">
            <span className="logo-mark">AR</span>
            Ankita Roy
          </a>

          <nav className="nav-links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className={`nav-link${activeSection === link.href.slice(1) ? ' active' : ''}`}
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <button
              className="icon-btn"
              onClick={() => setTheme((p) => (p === 'dark' ? 'light' : 'dark'))}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FaSun /> : <FaMoon />}
            </button>
            <button className="icon-btn hamburger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <MdMenu />
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN ── */}
      <main>
        <div className="wrapper">

          {/* ── HERO ── */}
          <section id="home" className="hero">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="hero-tag">
                <span className="hero-tag-dot" />
                Available for collaboration
              </div>
              <h1 className="hero-name">
                Hi, I am<br />
                <span>Ankita Roy</span>
              </h1>
              <p className="hero-role">
                I'm a <strong>{roles[roleIndex]}</strong>
              </p>
              <p className="hero-bio">
                A passionate Computer Science student from Tamluk, currently at Haldia Institute of Technology (2023–2027). 
                I love building things for the web, solving problems, and exploring the cosmos in my spare time.
              </p>
              <div className="hero-actions">
                <a href="#projects" className="btn-primary">
                  View My Work <FaArrowRight />
                </a>
                <a href="#contact" className="btn-outline">
                  Get in Touch <MdEmail />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="hero-img-wrap hero-image-col"
            >
              <div className="hero-img-ring" />
              <img src={profileImage} alt="Ankita Roy" className="hero-img" />

              <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hero-chip chip-bottom-left"
              >
                <div className="hero-chip-title">🎓 CSE @ HIT</div>
                <div className="hero-chip-sub">Batch of 2027</div>
              </motion.div>

              <motion.div
                animate={prefersReducedMotion ? {} : { y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="hero-chip chip-top-right"
              >
                <div className="hero-chip-title">🚀 Open to Work</div>
                <div className="hero-chip-sub">Internships & Projects</div>
              </motion.div>
            </motion.div>
          </section>

         
          {/* ── SKILLS ── */}
          <section id="skills" className="section">
            <SectionTitle icon={<FaCode />} label="Skills" title={<>Technical <em>Proficiencies</em></>} />
            <div className="skills-grid">
              <motion.div
                className="card"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, marginBottom: 24, fontSize: '1.1rem', color: 'var(--text)' }}>
                  Skill Levels
                </h3>
                {skills.map((skill, idx) => (
                  <div key={skill.name} className="skill-row">
                    <div className="skill-meta">
                      <span>{skill.name}</span>
                      <span className="skill-pct">{skill.value}%</span>
                    </div>
                    <div className="skill-track">
                      <motion.div
                        className="skill-fill"
                        style={{ background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.08 }}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                className="card"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, marginBottom: 20, fontSize: '1.1rem', color: 'var(--text)' }}>
                  Tech Stack
                </h3>
                <div className="badges-grid">
                  {techBadges.map((b, i) => (
                    <motion.div
                      key={b.name}
                      className="tech-badge"
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <span className="tech-badge-emoji">{b.icon}</span>
                      {b.name}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ── EDUCATION ── */}
          <section id="education" className="section">
            <SectionTitle icon={<FaGraduationCap />} label="Education" title={<>Academic <em>Journey</em></>} />
            <div className="edu-list">
              {education.map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="edu-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12 }}
                >
                  <img src={item.logo} alt={item.title} className="edu-logo" />
                  <div>
                    <span className="edu-badge" style={{ background: item.color }}>{item.badge}</span>
                    <div className="edu-title">{item.title}</div>
                    <div className="edu-school">{item.institute}</div>
                    <div className="edu-years">📅 {item.years}</div>
                    <div className="edu-detail">{item.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ── PROJECTS ── */}
          <section id="projects" className="section">
            <SectionTitle icon={<MdRocketLaunch />} label="Projects" title={<>Work I've <em>Built</em></>} />
            <div className="projects-grid">
              {projects.map((p, idx) => (
                <motion.div
                  key={p.name}
                  className="project-card"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="project-img-wrap">
                    <img src={p.image} alt={p.name} className="project-img" />
                    <div className="project-overlay" />
                    <div className="project-tags">
                      {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                    </div>
                  </div>
                  <div className="project-body">
                    <div className="project-name">{p.name}</div>
                    <p className="project-desc">{p.desc}</p>
                    <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                      View Project <FaArrowRight />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ── CONTACT ── */}
          <section id="contact" className="section">
            <SectionTitle icon={<MdEmail />} label="Contact" title={<>Let's Build <em>Something Great</em></>} />
            <div className="contact-grid">
              <motion.div
                className="card contact-info"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3>Let's connect!</h3>
                <p>
                  Whether you have a project idea, want to collaborate, or just want to say hello —
                  I'd love to hear from you. My inbox is always open.
                </p>

                <div className="contact-row">
                  <div className="contact-icon"><FaLocationDot /></div>
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-val">Tamluk, West Bengal, India</div>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon"><FaPhone /></div>
                  <div>
                    <div className="contact-label">Phone</div>
                    <div className="contact-val">+91 9563369260</div>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon"><MdEmail /></div>
                  <div>
                    <div className="contact-label">Email</div>
                    <a className="contact-val" href="mailto:ankitaroy1004@gmail.com">ankitaroy1004@gmail.com</a>
                  </div>
                </div>

                <div className="socials">
                  <a href="https://www.linkedin.com/in/ankitaroy1004" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn"><FaLinkedinIn /></a>
                  <a href="https://www.facebook.com/profile.php?id=61550497406127" target="_blank" rel="noreferrer" className="social-btn" aria-label="Facebook"><FaFacebookF /></a>
                  <a href="https://www.instagram.com/reels/C1s6-DOh3D9/" target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram"><FaInstagram /></a>
                  <a href="https://github.com/ankitaroy1004" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub"><FaGithub /></a>
                </div>
              </motion.div>

              <motion.div
                className="card"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 style={{ fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 800, marginBottom: 20, fontSize: '1.25rem', color: 'var(--text)' }}>
                  Send me an Email
                </h3>
                <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: 20 }}>
                  Click the button below to open your email app instantly with a pre-filled draft to contact me.
                </p>
                <a
                  href="mailto:ankitaroy1004@gmail.com?subject=Project%20Collaboration%20Inquiry&body=Hi%20Ankita%2C%0A%0AI%20would%20like%20to%20connect%20with%20you%20regarding..."
                  className="btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Email Me Now <MdEmail />
                </a>
              </motion.div>
            </div>
          </section>

        </div>
      </main>

    
    </>
  );
}