'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { track } from '../lib/analytics';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const CENTER = { x: 200, y: 200 };

/**
 * Dark static architecture diagram: subtle grid, dashed curved connectors
 * from outer nodes into the center node. No animation — hardcoded boxes.
 */
function ArchitectureDiagram({
  center,
  centerTone = 'lime',
  nodes = [],
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gridId = `arch-grid-${uid}`;
  const glowId = `arch-glow-${uid}`;

  const centerFill = centerTone === 'lime' ? '#A3E635' : '#2563EB';
  const centerText = centerTone === 'lime' ? '#09090B' : '#FFFFFF';

  const pathFor = (n) => {
    const mx = (n.x + CENTER.x) / 2;
    const my = (n.y + CENTER.y) / 2;
    const dx = CENTER.x - n.x;
    const dy = CENTER.y - n.y;
    const len = Math.hypot(dx, dy) || 1;
    const off = 26;
    const cx = mx + (-dy / len) * off;
    const cy = my + (dx / len) * off;
    return `M ${n.x} ${n.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${CENTER.x} ${CENTER.y}`;
  };

  const centerW = center.length * 9 + 40;
  const centerH = 46;

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden bg-[#0B0E13] md:min-h-[400px]">
      <svg
        viewBox="0 0 400 400"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id={gridId} width="30" height="30" patternUnits="userSpaceOnUse">
            <path
              d="M 30 0 L 0 0 0 30"
              fill="none"
              stroke="rgba(255,255,255,0.055)"
              strokeWidth="1"
            />
          </pattern>
          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="400" height="400" fill={`url(#${gridId})`} />

        {/* connectors */}
        {nodes.map((n) => (
          <path
            key={`path-${n.label}`}
            d={pathFor(n)}
            fill="none"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
            strokeDasharray="7 7"
          />
        ))}

        {/* outer nodes */}
        {nodes.map((n) => {
          const w = n.label.length * 7 + 26;
          const h = 32;
          return (
            <g key={`node-${n.label}`} opacity="0.95">
              <rect
                x={n.x - w / 2}
                y={n.y - h / 2}
                width={w}
                height={h}
                fill="rgba(255,255,255,0.03)"
                stroke={n.glow || 'rgba(255,255,255,0.35)'}
                strokeWidth="1.5"
                filter={n.glow ? `url(#${glowId})` : undefined}
              />
              <text
                x={n.x}
                y={n.y}
                dy="0.35em"
                textAnchor="middle"
                fill="#E4E4E7"
                fontSize="10"
                letterSpacing="1"
                style={{ fontFamily: 'monospace' }}
              >
                {n.label}
              </text>
            </g>
          );
        })}

        {/* center node */}
        <g filter={`url(#${glowId})`}>
          <rect
            x={CENTER.x - centerW / 2}
            y={CENTER.y - centerH / 2}
            width={centerW}
            height={centerH}
            fill={centerFill}
          />
          <text
            x={CENTER.x}
            y={CENTER.y}
            dy="0.35em"
            textAnchor="middle"
            fill={centerText}
            fontSize="13"
            fontWeight="800"
            letterSpacing="2"
            style={{ fontFamily: 'monospace' }}
          >
            {center}
          </text>
        </g>
      </svg>
    </div>
  );
}

const PROJECTS = [
  {
    num: '01',
    tag: 'MULTI-TENANT SAAS',
    title: 'COVIS AI',
    description:
      "An AI-powered platform for client management, tasks, business development, and onboarding, currently used by 50+ companies and 100+ individuals. Its Chrome extension scrapes LinkedIn profiles and Upwork jobs and scores each against the user's own profile. An Upwork MCP integration sends proposals directly to clients from inside the system. Frontend across tenants and user roles.",
    chips: ['Next.js', 'JavaScript', 'Tailwind CSS', 'Shadcn', 'RTK Query', 'Sentry', 'Chrome Extension', 'Web Scraping'],
    ctas: [{ label: 'Visit COVIS AI', href: 'https://covis.ai/' }],
    type: 'product',
    image: { src: '/covis-ai.jpg', alt: 'COVIS AI, from the first outreach to the last sprint' },
    gallery: [
      { src: '/covis-conversations.jpg', alt: 'COVIS AI Client Conversations screen with live deal signals' },
      { src: '/covis-proposals.jpg', alt: 'COVIS AI Proposal Details screen in Manage Proposals' },
    ],
    showFullDescription: true,
  },
  {
    num: '02',
    tag: 'HEALTHCARE PLATFORM',
    title: 'Ogow Health',
    description:
      'A national child-immunization platform for Somalia. Hospitals and clinics record newborn vaccinations and dose histories in one place, giving health officials a clear view of coverage across the country. 500+ clinics are registered in the system.',
    chips: ['React.js', 'Redux', 'Axios', 'Tailwind CSS'],
    ctas: [{ label: 'Visit Ogow Health', href: 'https://ogowhealth.com/en/' }],
    showFullDescription: true,
    type: 'product',
    image: { src: '/ogow-health.jpg', alt: 'Ogow Health, digital health platform' },
    gallery: [
      { src: '/ogow-home.jpg', alt: 'Ogow Health website homepage' },
      { src: '/ogow-story.jpg', alt: 'Ogow Health website, Our Story page' },
    ],
  },
  {
    num: '03',
    tag: 'OPEN SOURCE PRODUCT',
    title: 'Globe At Once',
    description:
      'A free, open source world time product, built end to end from product decisions to launch. One page shows local time, working hours, holidays, and the best calling time for places around the world. 174 city pair pages bring people in from search.',
    chips: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Open Source'],
    ctas: [
      { label: 'Visit Globe At Once', href: 'https://globeatonce.vercel.app' },
      { label: 'View on GitHub', href: 'https://github.com/Bilal-Khan152/globeatonce' },
    ],
    type: 'product',
    image: { src: '/globe-at-once.png', alt: 'Globe At Once, before you message them, know their time' },
    showFullDescription: true,
  },
  {
    num: '04',
    tag: 'RESTAURANT POS & ORDERING',
    title: 'Chilli Boon',
    description:
      'Both sides of a complete POS system for a small restaurant in Nowshera: the admin portal, where staff run orders, kitchen and tables, and the public website, where customers place orders and reach the team directly.',
    chips: ['Next.js', 'Tailwind CSS', 'Shadcn', 'ASP.NET Core', 'SQL Server', 'EF Core'],
    ctas: [],
    type: 'product',
    image: { src: '/chilli-boon-admin.jpg', alt: 'Chilli Boon admin portal overview' },
    imageSecondary: { src: '/chilli-boon.jpg', alt: 'Chilli Boon public website homepage' },
    showFullDescription: true,
  },
];

function ProjectCard({ project }) {
  const descRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);
  const [maxHeight, setMaxHeight] = useState(project.showFullDescription ? 'none' : '8.125rem');

  useEffect(() => {
    const updateHeight = () => {
      if (descRef.current) {
        if (project.showFullDescription) {
          setIsClamped(false);
          setMaxHeight('none');
          return;
        }
        setIsClamped(descRef.current.scrollHeight > 132);
        setMaxHeight(expanded ? `${descRef.current.scrollHeight}px` : '8.125rem');
      }
    };
    const rafId = requestAnimationFrame(updateHeight);
    window.addEventListener('resize', updateHeight);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateHeight);
    };
  }, [expanded]);

  return (
    <article className="h-full border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-900">
      <div className="grid h-full md:grid-cols-2">
        <div className="flex flex-col justify-between p-8 md:p-10">
          <div>
            <div className="flex items-center font-mono text-[11px] tracking-widest text-blue-600 dark:text-blue-500">
              <span>
                {project.num} · {project.tag}
              </span>
            </div>
            <h3 className="mt-5 font-sans text-4xl font-extrabold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
              {project.title}
            </h3>
            <div className="relative mt-4">
              <div
                style={{ maxHeight }}
                className="overflow-hidden transition-[max-height] duration-500 ease-in-out"
              >
                <p ref={descRef} className="leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {project.description}
                </p>
              </div>
              {isClamped && !expanded && (
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-white dark:from-zinc-900 to-transparent" />
              )}
            </div>
            {isClamped && (
              <button
                type="button"
                onClick={() => setExpanded((c) => !c)}
                className="font-mono text-xs font-bold underline underline-offset-4 text-zinc-950 dark:text-zinc-50 mt-3 cursor-pointer transition-colors hover:text-blue-600 dark:hover:text-blue-400"
              >
                {expanded ? 'Show less' : 'Show more'}
              </button>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.chips.map((chip) => (
                <span
                  key={chip}
                  className="border border-zinc-200 px-3 py-1.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:text-zinc-400"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
          {project.ctas?.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.ctas.map((cta, i) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track('work_link_clicked', { project: project.title, label: cta.label })}
                  className={
                    i === 0
                      ? 'inline-flex items-center gap-2 bg-lime-400 px-5 py-3 font-mono text-xs font-semibold tracking-wide text-zinc-950 transition-colors hover:bg-lime-300'
                      : 'inline-flex items-center gap-2 border border-zinc-300 px-5 py-3 font-mono text-xs font-semibold tracking-wide text-zinc-900 transition-colors hover:border-zinc-500 dark:border-white/15 dark:text-zinc-100 dark:hover:border-white/40'
                  }
                >
                  {cta.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </div>
        {project.image ? (
          <div className="relative h-full min-h-[320px] overflow-hidden bg-[#101014] md:min-h-[400px]">
            <img
              src={project.image.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-md"
            />
            {project.gallery ? (
              <div className="absolute inset-0 flex flex-col gap-3 p-5 md:p-6">
                {[project.image, ...project.gallery].map((img) => (
                  <div key={img.src} className="flex min-h-0 flex-1 items-center justify-center">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="max-h-full w-auto max-w-full border border-white/15 object-contain shadow-2xl"
                    />
                  </div>
                ))}
              </div>
            ) : project.imageSecondary ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 md:p-6">
                <img
                  src={project.image.src}
                  alt={project.image.alt}
                  className="h-auto max-h-[56%] w-auto max-w-full border border-white/15 object-contain shadow-2xl"
                />
                <img
                  src={project.imageSecondary.src}
                  alt={project.imageSecondary.alt}
                  className="h-auto max-h-[38%] w-auto max-w-full border border-white/15 object-contain shadow-2xl"
                />
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center p-6 md:p-8">
                <img
                  src={project.image.src}
                  alt={project.image.alt}
                  className="h-auto max-h-full w-full border border-white/15 object-contain shadow-2xl"
                />
              </div>
            )}
          </div>
        ) : (
          <ArchitectureDiagram
            center={project.diagram.center}
            centerTone={project.diagram.centerTone}
            nodes={project.diagram.nodes}
          />
        )}
      </div>
    </article>
  );
}

export default function Work() {
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  const matches = PROJECTS;

  const total = matches.length;
  const currentIndex = total > 0 ? Math.min(index, total - 1) : 0;

  const prev = () => {
    setIndex((i) => (i - 1 + total) % total);
  };
  const next = () => {
    setIndex((i) => (i + 1) % total);
  };
  const pad = (n) => String(n).padStart(2, '0');

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > minSwipeDistance && total > 1) {
      next();
    } else if (distance < -minSwipeDistance && total > 1) {
      prev();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  return (
    <section id="work" className="border-t border-zinc-200 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="md:grid md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <Reveal>
              <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">05 / 06</p>
              <p className="mt-2 font-mono text-sm text-zinc-900 dark:text-zinc-100">
                Selected work
              </p>
            </Reveal>
          </div>
          <div className="mt-10 md:col-span-9 md:mt-0">
            <Reveal>
              <h2 className="font-sans text-4xl font-bold tracking-tight text-zinc-950 md:text-6xl dark:text-white">
                From product questions to systems for real work.
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 flex items-center justify-end gap-3">
                <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  {pad(currentIndex + 1)} / {pad(total)}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    disabled={total <= 1}
                    aria-label="Previous project"
                    className="w-10 h-10 cursor-pointer border border-[#E4E4E7] dark:border-white/10 bg-white dark:bg-[#131316] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA] transition-opacity disabled:opacity-40 hover:border-[#09090B] dark:hover:border-white/40"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    disabled={total <= 1}
                    aria-label="Next project"
                    className="w-10 h-10 cursor-pointer border border-[#E4E4E7] dark:border-white/10 bg-white dark:bg-[#131316] flex items-center justify-center text-[#09090B] dark:text-[#FAFAFA] transition-opacity disabled:opacity-40 hover:border-[#09090B] dark:hover:border-white/40"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div
                tabIndex={0}
                onKeyDown={onKeyDown}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
                aria-label="Projects horizontal slider"
                className="mt-8 relative overflow-hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-zinc-400"
              >
                <div
                  className="flex transition-transform duration-500 ease-out will-change-transform"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {matches.map((p) => (
                    <div key={p.num} className="w-full shrink-0">
                      <ProjectCard project={p} />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
