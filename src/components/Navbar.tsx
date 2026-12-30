import { useEffect, useState, type CSSProperties } from 'react';
import { Menu, X, Sun, Moon, Globe, ChevronDown, Download } from 'lucide-react';

import { profile } from '@/data/portfolio';
import { useApp } from '@/context/AppContext';

const PROFILE_IMAGE = '/images/profile/chhairin_profile.jpg';

type Link = { href: string; key: string; label: string };
type Item = Link & { children?: Link[] };

/* `key` looks up the translation in t.nav; `label` is the English fallback.
   Each href must match a section id on your page. */
const ITEMS: Item[] = [
  { href: '#home', key: 'home', label: 'Home' },
  { href: '#about', key: 'about', label: 'About' },
  {
    href: '#work',
    key: 'work',
    label: 'Work',
    children: [
      { href: '#experience', key: 'experience', label: 'Experience' },
      { href: '#education', key: 'education', label: 'Education' },
      { href: '#devops', key: 'devops', label: 'DevOps' },
      { href: '#skills', key: 'skills', label: 'Skills' },
      { href: '#projects', key: 'projects', label: 'Projects' },
    ],
  },
  { href: '#contact', key: 'contact', label: 'Contact' },
];

const LINKS: Link[] = ITEMS.flatMap((i) => i.children ?? [i]);

const COLORS = {
  dark: { '--nav-bg': '#0c0820', '--nav-menu': '#0f0b28', '--nav-soft': '#17132a', '--nav-line': 'rgba(255,255,255,0.09)', '--nav-text': '#f4f2fa', '--nav-muted': '#a9a7c0' },
  light: { '--nav-bg': '#ffffff', '--nav-menu': '#ffffff', '--nav-soft': '#f0eef9', '--nav-line': 'rgba(20,10,50,0.10)', '--nav-text': '#151029', '--nav-muted': '#5d5975' },
};

const ACTIVE = 'bg-gradient-to-r from-[#7c3fe4] to-[#4f82ee] text-white';
const IDLE = 'text-[var(--nav-muted)] hover:bg-[var(--nav-soft)] hover:text-[var(--nav-text)]';
const ROUND = 'flex h-9 items-center justify-center rounded-full border border-[var(--nav-line)] bg-[var(--nav-soft)] text-[var(--nav-text)]';

export default function Navbar() {
  const { theme, toggleTheme, lang, setLang, t } = useApp();
  const labels = (t.nav ?? {}) as unknown as Record<string, string>;
  const text = (link: Link) => labels[link.key] ?? link.label;

  const [open, setOpen] = useState(false); // mobile menu
  const [work, setWork] = useState(false); // Work dropdown
  const [active, setActive] = useState('#home');

  /* Highlight the section on screen */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(`#${hit.target.id}`);
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    LINKS.forEach(({ href }) => {
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setWork(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (href: string) => {
    setActive(href);
    setOpen(false);
    setWork(false);
  };

  const link = (item: Link, extra: string) => (
    <a
      key={item.href}
      href={item.href}
      onClick={() => go(item.href)}
      className={`${extra} text-sm font-medium transition-colors ${active === item.href ? ACTIVE : IDLE}`}
    >
      {text(item)}
    </a>
  );

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3"
      style={COLORS[theme === 'dark' ? 'dark' : 'light'] as CSSProperties}
    >
      <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between rounded-[22px] border border-[var(--nav-line)] bg-[var(--nav-bg)] px-3 sm:px-5">
        <a href="#home" onClick={() => go('#home')} className="flex items-center gap-3">
          <img src={PROFILE_IMAGE} alt="" className="h-10 w-10 rounded-full border-2 border-[var(--nav-line)] object-cover" />
          <span className="whitespace-nowrap text-xs font-semibold tracking-[0.22em] text-[var(--nav-text)] sm:text-sm">
            CHHAIRIN
          </span>
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {ITEMS.map((item) => {
            if (!item.children) return link(item, 'flex h-9 items-center rounded-full px-4');

            const inside = item.children.some((c) => c.href === active);
            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setWork(true)}
                onMouseLeave={() => setWork(false)}
              >
                <button
                  type="button"
                  onClick={() => setWork(true)}
                  aria-expanded={work}
                  className={`flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium ${inside ? ACTIVE : work ? 'bg-[var(--nav-soft)] text-[var(--nav-text)]' : IDLE
                    }`}
                >
                  {text(item)}
                  <ChevronDown className={`h-4 w-4 transition-transform ${work ? 'rotate-180' : ''}`} />
                </button>

                {work && (
                  /* pt-4 bridges the gap so the menu stays open on hover */
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-4">
                    <div className="flex w-48 flex-col rounded-[18px] border border-[var(--nav-line)] bg-[var(--nav-menu)] p-2 shadow-xl">
                      {item.children.map((child) => link(child, 'flex h-11 items-center rounded-xl px-4'))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'km' : 'en')}
            aria-label={lang === 'en' ? 'Switch to Khmer' : 'Switch to English'}
            className={`${ROUND} gap-2 px-3 text-xs font-semibold`}
          >
            <Globe className="h-4 w-4" />
            {lang === 'en' ? 'KM' : 'EN'}
          </button>

          <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className={`${ROUND} w-9`}>
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className={`hidden h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold md:flex ${ACTIVE}`}
            >
              <Download className="h-4 w-4" />
              {labels.resume ?? 'Resume'}
            </a>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`${ROUND} w-9 lg:hidden`}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 flex max-h-[calc(100dvh-100px)] max-w-7xl flex-col overflow-y-auto rounded-[22px] border border-[var(--nav-line)] bg-[var(--nav-menu)] p-3 lg:hidden">
          {LINKS.map((item) => link(item, 'flex min-h-11 shrink-0 items-center rounded-xl px-4'))}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className={`mt-2 flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl text-sm font-semibold md:hidden ${ACTIVE}`}
            >
              <Download className="h-4 w-4" />
              {labels.downloadResume ?? 'Download resume'}
            </a>
          )}
        </div>
      )}
    </header>
  );
}