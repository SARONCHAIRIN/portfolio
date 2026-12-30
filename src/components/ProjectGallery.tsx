import { useState } from 'react';
import { Github, ExternalLink, Search } from 'lucide-react';
import { otherProjects, type OtherProject } from '@/data/portfolio';
import Reveal from '@/components/Reveal';

const GROUPS = [
    { title: 'Platform', options: ['Web', 'Mobile', 'Desktop', 'Backend'] },
    { title: 'Language', options: ['Dart', 'TypeScript', 'JavaScript', 'Java'] },
    { title: 'Framework', options: ['Flutter', 'React', 'Spring Boot', 'Express'] },
    { title: 'Feature', options: ['Dark mode', 'REST API', 'Real-time'] },
];

// Tags not already listed in a project's `tech`. Keys must match project names.
const EXTRA_TAGS: Record<string, string[]> = {
    'Household Food System (API)': ['Backend', 'JavaScript', 'REST API'],
    'Household Food System (Web)': ['Web', 'TypeScript', 'Dark mode'],
    'E SHOP': ['Web', 'Mobile', 'Desktop'],
    'MYCHAT Backend API': ['Backend', 'Java', 'REST API', 'Real-time'],
    'MYCHAT Flutter Frontend': ['Web', 'Mobile', 'Desktop', 'Dark mode', 'Real-time'],
    'Portfolio Website': ['Web', 'Dark mode'],
};

const tagsOf = (p: OtherProject) => [...p.tech, ...(EXTRA_TAGS[p.name] ?? [])];

// Tabs: the main options first, then every other tag used by a project.
const TABS = [
    'All',
    ...new Set(
        [...GROUPS.flatMap((g) => g.options), ...otherProjects.flatMap(tagsOf)].filter((tag) =>
            otherProjects.some((p) => tagsOf(p).includes(tag)),
        ),
    ),
];

export default function ProjectGallery() {
    const [active, setActive] = useState('All');
    const [query, setQuery] = useState('');

    const q = query.trim().toLowerCase();
    const shown = otherProjects.filter(
        (p) =>
            (active === 'All' || tagsOf(p).includes(active)) &&
            [p.name, p.description, ...tagsOf(p)].join(' ').toLowerCase().includes(q),
    );

    return (
        <div className="mt-10">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div
                    role="group"
                    aria-label="Filter projects"
                    className="flex min-w-0 flex-1 gap-1 overflow-x-auto rounded-full p-1.5"
                    style={{ border: '1px solid var(--border)', backgroundColor: 'var(--bg-elevated)', scrollbarWidth: 'thin' }}
                >
                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            aria-pressed={active === tab}
                            onClick={() => setActive(tab)}
                            className="shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-medium transition-colors"
                            style={{
                                background: active === tab ? 'var(--accent)' : 'transparent',
                                color: active === tab ? '#fff' : 'var(--text-secondary)',
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <label
                    className="flex focus-within:ring-2 items-center gap-2 rounded-full px-4 py-3 lg:w-64"
                    style={{ border: '1px solid var(--border)', backgroundColor: 'var(--bg-elevated)' }}
                >
                    <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search projects..."
                        aria-label="Search projects"
                        className="w-full bg-transparent text-sm outline-none"
                        style={{ color: 'var(--text-primary)' }}
                    />
                </label>
            </div>

            {shown.length === 0 && (
                <p className="mt-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    No projects found. Choose All or clear the search.
                </p>
            )}

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((p, i) => (
                    <Reveal key={p.name} delay={i * 100}>
                        <div
                            className="card-surface group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1"
                            style={{
                                border: '1px solid var(--border)',
                                backgroundColor: 'var(--bg-card)',
                            }}
                        >
                            {/* --- Image / Preview Top Section --- */}
                            <div className="relative h-48 w-full overflow-hidden bg-[var(--bg-elevated)] border-b border-[var(--border)]">
                                {p.image ? (
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
                                        {p.name} Preview
                                    </div>
                                )}
                                {p.tagLabel && (
                                    <div
                                        className="absolute top-3 left-3 rounded-md px-2 py-1 font-mono text-[10px] shadow"
                                        style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-primary)', border: '1px solid var(--border)' }}
                                    >
                                        &lt;/{p.tagLabel}&gt;
                                    </div>
                                )}
                            </div>

                            {/* --- Card Body --- */}
                            <div className="flex flex-1 flex-col p-6">
                                <h4
                                    className="text-lg font-bold"
                                    style={{ color: 'var(--text-primary)' }}
                                >
                                    {p.name}
                                </h4>
                                <p
                                    className="mt-2 flex-1 text-sm leading-relaxed"
                                    style={{ color: 'var(--text-secondary)' }}
                                >
                                    {p.description}
                                </p>

                                {/* Tech Stack Tags */}
                                <div className="mt-4 flex flex-wrap gap-1.5">
                                    {p.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-md px-2 py-0.5 font-mono text-[11px]"
                                            style={{
                                                backgroundColor: 'var(--bg-elevated)',
                                                color: 'var(--text-muted)',
                                                border: '1px solid var(--border)',
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* --- Action Buttons (Code & Demo / Swagger) --- */}
                                <div className="mt-6 grid grid-cols-2 gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                                    {p.github ? (
                                        <a
                                            href={p.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all hover:opacity-90"
                                            style={{
                                                backgroundColor: 'var(--bg-elevated)',
                                                color: 'var(--text-primary)',
                                                border: '1px solid var(--border)',
                                            }}
                                        >
                                            <Github className="h-4 w-4" />
                                            Code
                                        </a>
                                    ) : (
                                        <div />
                                    )}

                                    <a
                                        href={p.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition-all hover:opacity-90 ${!p.github ? 'col-span-2' : ''}`}
                                        style={{
                                            backgroundColor: 'var(--accent)',
                                            color: '#fff',
                                        }}
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                        {p.name.includes('API') ? 'Swagger' : 'Demo'}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </div>
    );
}