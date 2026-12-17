import { Wind, Server, Smartphone, Wrench, GitBranch } from 'lucide-react';
import { skillCategories, type SkillCategory } from '@/data/portfolio';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { useApp } from '@/context/AppContext';

const iconMap = {
  flutter: Wind,
  server: Server,
  platform: Smartphone,
  tools: Wrench,
  devops: GitBranch,
} as const;

const DEVICON = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

// Keys ជាឈ្មោះ skill ជាអក្សរតូច (lowercase) ពី @/data/portfolio
const skillLogos: Record<string, string> = {
  // Languages
  dart: DEVICON('dart/dart-original.svg'),
  java: DEVICON('java/java-original.svg'),
  'c++': DEVICON('cplusplus/cplusplus-original.svg'),
  c: DEVICON('c/c-original.svg'),
  python: DEVICON('python/python-original.svg'),
  javascript: DEVICON('javascript/javascript-original.svg'),
  typescript: DEVICON('typescript/typescript-original.svg'),
  html: DEVICON('html5/html5-original.svg'),
  html5: DEVICON('html5/html5-original.svg'),
  css: DEVICON('css3/css3-original.svg'),
  css3: DEVICON('css3/css3-original.svg'),
  sql: DEVICON('azuresqldatabase/azuresqldatabase-original.svg'),

  // Mobile & Frontend
  flutter: DEVICON('flutter/flutter-original.svg'),
  react: DEVICON('react/react-original.svg'),
  'tailwind css': DEVICON('tailwindcss/tailwindcss-original.svg'),
  tailwind: DEVICON('tailwindcss/tailwindcss-original.svg'),
  android: DEVICON('android/android-original.svg'),
  ios: DEVICON('apple/apple-original.svg'),

  // Backend & Databases
  'spring boot': DEVICON('spring/spring-original.svg'),
  spring: DEVICON('spring/spring-original.svg'),
  'node.js': DEVICON('nodejs/nodejs-original.svg'),
  nodejs: DEVICON('nodejs/nodejs-original.svg'),
  express: DEVICON('express/express-original.svg'),
  'express.js': DEVICON('express/express-original.svg'),
  postgresql: DEVICON('postgresql/postgresql-original.svg'),
  postgres: DEVICON('postgresql/postgresql-original.svg'),
  mysql: DEVICON('mysql/mysql-original.svg'),
  firebase: DEVICON('firebase/firebase-original.svg'),

  // Tools, IoT & DevOps
  git: DEVICON('git/git-original.svg'),
  github: DEVICON('github/github-original.svg'),
  docker: DEVICON('docker/docker-original.svg'),
  'docker compose': DEVICON('docker/docker-original.svg'),
  postman: DEVICON('postman/postman-original.svg'),
  'android studio': DEVICON('androidstudio/androidstudio-original.svg'),
  'vs code': DEVICON('vscode/vscode-original.svg'),
  datagrip: DEVICON('datagrip/datagrip-original.svg'),
  vercel: DEVICON('vercel/vercel-original.svg'),
  arduino: DEVICON('arduino/arduino-original.svg'),
  jenkins: DEVICON('jenkins/jenkins-original.svg'),
  linux: DEVICON('linux/linux-original.svg'),
  figma: DEVICON('figma/figma-original.svg'),
};

function getSkillLogo(skillName: string): string | undefined {
  return skillLogos[skillName.trim().toLowerCase()];
}

function CategoryCard({ category }: { category: SkillCategory }) {
  const { t } = useApp();
  const Icon = iconMap[category.icon];

  return (
    <div
      className="card-surface group p-6 transition-all duration-300 hover:-translate-y-0.5"
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent-border)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
          style={{
            backgroundColor: 'var(--accent-bg)',
            color: 'var(--accent-text)',
            boxShadow: 'inset 0 0 0 1px var(--accent-border)',
          }}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3
          className="text-base font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          {t.skills.categories[category.key]}
        </h3>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {category.skills.map((s) => {
          const logo = getSkillLogo(s);
          return (
            <span
              key={s}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors"
              style={{
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-border)';
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {logo && (
                <img
                  src={logo}
                  alt={`${s} logo`}
                  className="h-4 w-4 shrink-0 object-contain"
                  loading="lazy"
                />
              )}
              <span>{s}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useApp();

  return (
    <section
      id="skills"
      className="section-pad"
      style={{ backgroundColor: 'var(--bg-subtle)' }}
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow={t.skills.eyebrow}
            title={t.skills.title}
            description={t.skills.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skillCategories.map((c, i) => (
            <Reveal key={c.key} delay={i * 80}>
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}