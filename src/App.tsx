import { useState } from 'react';
import {
  ABOUT_PARAGRAPHS,
  CORE_CURIOSITY_PILLARS,
  PROFILE,
  PROJECTS,
  SKILLS,
  type ProjectItem,
} from './data/portfolio';
import { CardCircuitAccent, PageCircuitBackdrop } from './components/CircuitPattern';
import { CyberBadge } from './components/CyberBadge';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CompassIcon,
  CopyIcon,
  GithubIcon,
  GlobeIcon,
  GraduationCapIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SkillIcon,
} from './components/Icons';
import { MonogramFZ } from './components/MonogramFZ';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { Reveal } from './components/Reveal';

function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8]">
        <span className="text-[#00A8FF]">{index}</span>
        <span className="h-px w-6 bg-[#00A8FF]/50" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight text-[#F1F5F9] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#94A3B8]">{subtitle}</p>
      )}
    </div>
  );
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0D1117] text-[#F1F5F9]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#00A8FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0D1117]"
      >
        Skip to main content
      </a>

      <PageCircuitBackdrop />
      <Navbar />

      <main id="main-content" className="relative z-10">
        {/* 1. HERO / HOME */}
        <section
          id="home"
          className="scroll-mt-20 pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Text column */}
              <div className="lg:col-span-7 space-y-6">
                {/* Availability status */}
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00A8FF]/30 bg-[#131922]/90 px-3.5 py-1.5 text-xs sm:text-[13px] text-[#E2E8F0] shadow-[0_0_20px_-8px_rgba(0,168,255,0.35)]">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="animate-status-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00A8FF]" />
                  </span>
                  <span className="leading-snug">{PROFILE.availability}</span>
                </div>

                {/* Display Name */}
                <div className="space-y-3">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06]">
                    <span className="text-[#F1F5F9]">{PROFILE.firstName}</span>{' '}
                    <span className="bg-gradient-to-r from-[#38BDF8] via-[#00A8FF] to-[#38BDF8] bg-clip-text text-transparent">
                      {PROFILE.lastName}
                    </span>
                  </h1>
                  <p className="text-base sm:text-lg lg:text-xl font-medium text-[#38BDF8]">
                    {PROFILE.role}
                  </p>
                </div>

                {/* Tagline */}
                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#94A3B8]">
                  {PROFILE.tagline}
                </p>

                {/* Location & quiet metadata */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#94A3B8]">
                  <span className="inline-flex items-center gap-2">
                    <MapPinIcon className="w-4 h-4 text-[#00A8FF]" />
                    <span>{PROFILE.location}</span>
                  </span>
                  <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#1E293B]" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#94A3B8] tracking-wide">
                    Data Privacy · Foundational Security
                  </span>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-xl bg-[#00A8FF] hover:bg-[#38BDF8] px-5 py-3 text-sm font-semibold text-[#0D1117] shadow-[0_10px_28px_-10px_rgba(0,168,255,0.65)] transition-all duration-200"
                  >
                    <span>View Projects</span>
                    <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1E293B] hover:border-[#00A8FF]/55 bg-[#131922]/85 hover:bg-[#17202C] px-5 py-3 text-sm font-medium text-[#F1F5F9] transition-colors duration-200"
                  >
                    <span>Let&apos;s Connect</span>
                  </a>
                </div>
              </div>

              {/* Custom Cyber Graphic Badge */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <CyberBadge />
              </div>
            </div>
          </div>
        </section>

        {/* Subtle divider */}
        <div className="mx-auto max-w-6xl px-5 sm:px-8" aria-hidden="true">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1E293B] to-transparent" />
        </div>

        {/* 2. ABOUT ME & EDUCATION */}
        <section id="about" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <SectionHeading
                index="01"
                eyebrow="About Me & Education"
                title="Starting with the fundamentals of digital trust"
              />
            </Reveal>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* First-person narrative */}
              <Reveal className="lg:col-span-7 space-y-5" delayMs={80}>
                {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base leading-[1.78] text-[#94A3B8]"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* 4 curiosity pillars */}
                <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CORE_CURIOSITY_PILLARS.map((pillar) => (
                    <div
                      key={pillar.label}
                      className="rounded-xl border border-[#1E293B] bg-[#131922]/70 px-3.5 py-3"
                    >
                      <div className="text-xs font-semibold text-[#F1F5F9]">{pillar.label}</div>
                      <div className="mt-1 text-[11px] leading-snug text-[#94A3B8]">
                        {pillar.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* Education & Current Status Card */}
              <Reveal className="lg:col-span-5" delayMs={160}>
                <div className="cyber-card rounded-2xl p-6 sm:p-7 space-y-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="w-10 h-10 rounded-xl bg-[#00A8FF]/10 border border-[#00A8FF]/30 flex items-center justify-center text-[#38BDF8]">
                        <GraduationCapIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
                          Education
                        </div>
                        <div className="text-sm font-semibold text-[#F1F5F9]">Academic Track</div>
                      </div>
                    </div>
                    <span className="rounded-full border border-[#00A8FF]/35 bg-[#00A8FF]/10 px-2.5 py-1 text-[11px] font-mono text-[#38BDF8]">
                      In Progress
                    </span>
                  </div>

                  <div className="border-t border-[#1E293B] pt-5 space-y-4">
                    <div>
                      <h3 className="text-lg font-semibold text-[#F1F5F9]">{PROFILE.program}</h3>
                      <p className="text-sm text-[#38BDF8] mt-0.5">{PROFILE.institution}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#94A3B8]">
                        <MapPinIcon className="w-3.5 h-3.5 text-[#00A8FF]" />
                        {PROFILE.location}
                      </p>
                    </div>

                    <dl className="space-y-3 pt-2 border-t border-[#1E293B]/80 text-sm">
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-[#94A3B8] shrink-0">Degree</dt>
                        <dd className="text-right text-[#F1F5F9] font-medium leading-snug">
                          {PROFILE.degree}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-[#94A3B8] shrink-0">Institution</dt>
                        <dd className="text-right text-[#F1F5F9] font-medium">
                          {PROFILE.institution}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-[#94A3B8] shrink-0">Current Status</dt>
                        <dd className="text-right text-[#F1F5F9] font-medium">
                          {PROFILE.semester}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-[#94A3B8] shrink-0">Primary Interest</dt>
                        <dd className="text-right text-[#F1F5F9] font-medium">
                          Security &amp; Data Privacy
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-[#94A3B8] shrink-0">Open To</dt>
                        <dd className="text-right text-[#F1F5F9] font-medium">
                          Research &amp; Study Groups
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS & EXPERTISE */}
        <section id="skills" className="scroll-mt-20 py-20 sm:py-24 bg-[#131922]/30 border-y border-[#1E293B]/70">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <SectionHeading
                index="02"
                eyebrow="Technical Skills & Expertise"
                title="Core foundations I am actively learning"
                subtitle="Five interconnected areas shaping my first-semester toolkit—from how packets traverse a network to how code and encryption safeguard information."
              />
            </Reveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
              {SKILLS.map((skill, idx) => {
                const spanClass =
                  idx < 3
                    ? 'lg:col-span-2'
                    : idx === 4
                    ? 'md:col-span-2 lg:col-span-3'
                    : 'lg:col-span-3';

                return (
                  <Reveal key={skill.id} delayMs={idx * 65} className={spanClass}>
                    <article className="cyber-card group h-full rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-0.5">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5">
                          <div className="w-12 h-12 rounded-xl bg-[#00A8FF]/10 border border-[#00A8FF]/30 group-hover:border-[#38BDF8]/60 group-hover:bg-[#00A8FF]/15 flex items-center justify-center text-[#38BDF8] transition-colors">
                            <SkillIcon name={skill.icon} className="w-6 h-6" />
                          </div>
                          <span className="font-mono text-[11px] text-[#64748B] tracking-wider">
                            0{idx + 1}
                          </span>
                        </div>

                        <h3 className="text-lg font-semibold text-[#F1F5F9] tracking-tight">
                          {skill.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                          {skill.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#1E293B]/80 flex flex-wrap gap-1.5">
                        {skill.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-md bg-[#0D1117]/80 border border-[#1E293B] px-2.5 py-1 text-[11px] font-mono text-[#94A3B8]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. FEATURED PROJECTS */}
        <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <SectionHeading
                  index="03"
                  eyebrow="Featured Projects"
                  title="Foundational security & scripting builds"
                  subtitle="Focused learning projects turning core cyber-security concepts into practical, inspectable utilities. Open any card to explore an interactive concept preview."
                />
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start sm:self-end rounded-xl border border-[#1E293B] hover:border-[#00A8FF]/50 bg-[#131922] px-4 py-2.5 text-xs font-medium text-[#F1F5F9] transition-colors shrink-0"
                >
                  <GithubIcon className="w-4 h-4 text-[#38BDF8]" />
                  <span>{PROFILE.github}</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
                </a>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project, idx) => (
                <Reveal key={project.id} delayMs={idx * 75}>
                  <article className="cyber-card group relative h-full overflow-hidden rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-0.5">
                    <CardCircuitAccent variant={project.circuitVariant} />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#00A8FF]/30 bg-[#00A8FF]/10 px-3 py-1 text-[11px] font-mono text-[#38BDF8]">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-[#64748B]">{project.index}</span>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 w-10 h-10 rounded-xl bg-[#0D1117] border border-[#1E293B] group-hover:border-[#00A8FF]/45 flex items-center justify-center text-[#38BDF8] shrink-0 transition-colors">
                          <SkillIcon name={project.icon} className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-semibold text-[#F1F5F9] tracking-tight leading-snug group-hover:text-white transition-colors">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                            {project.summary}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 mt-6 pt-4 border-t border-[#1E293B]/80 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.focusAreas.map((area) => (
                          <span
                            key={area}
                            className="text-[11px] font-mono text-[#94A3B8] bg-[#0D1117]/75 border border-[#1E293B] rounded-md px-2 py-0.5"
                          >
                            {area}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>{project.previewLabel}</span>
                        <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CURRENTLY PURSUING — ACADEMIC MILESTONE NOTE */}
        <section id="milestones" className="scroll-mt-20 pb-20 sm:pb-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="cyber-card-subtle rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4 max-w-2xl">
                  <div className="w-11 h-11 rounded-xl bg-[#00A8FF]/10 border border-[#00A8FF]/30 flex items-center justify-center text-[#38BDF8] shrink-0 mt-0.5">
                    <CompassIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#38BDF8]">
                      <span>04</span>
                      <span className="h-px w-5 bg-[#00A8FF]/50" aria-hidden="true" />
                      <span>Academic Milestone · Currently Pursuing</span>
                    </div>
                    <h2 className="mt-2 text-lg sm:text-xl font-semibold text-[#F1F5F9]">
                      Building toward verified credentials, step by step
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      As a first-semester BS Cyber Security student, I am currently focused on core
                      university coursework, guided lab practice, and foundational scripting. Formal
                      certifications and external achievements will be listed here only as I earn
                      and verify them.
                    </p>
                  </div>
                </div>

                <div className="md:text-right shrink-0 pl-15 md:pl-0">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#1E293B] bg-[#0D1117] px-3.5 py-1.5 text-xs font-mono text-[#94A3B8]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                    Semester 01 · Active
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Subtle divider */}
        <div className="mx-auto max-w-6xl px-5 sm:px-8" aria-hidden="true">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1E293B] to-transparent" />
        </div>

        {/* 6. CONTACT / LET'S CONNECT */}
        <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <div className="cyber-card rounded-3xl p-7 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Left: Monogram & intro */}
                  <div className="lg:col-span-5 space-y-5">
                    <MonogramFZ size="lg" />

                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#38BDF8]">
                        <span>05</span>
                        <span className="h-px w-6 bg-[#00A8FF]/50" aria-hidden="true" />
                        <span>Contact</span>
                      </div>
                      <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
                        Let&apos;s Connect
                      </h2>
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#94A3B8]">
                        Whether you are an instructor, classmate, study-group peer, or future
                        internship reviewer, I welcome thoughtful conversations around cyber
                        security fundamentals, entry-level research, and collaborative learning.
                      </p>
                    </div>

                    <div className="pt-2 space-y-2.5 text-sm text-[#94A3B8]">
                      <div className="flex items-center gap-2.5">
                        <MapPinIcon className="w-4 h-4 text-[#00A8FF] shrink-0" />
                        <span>{PROFILE.location}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="w-4 h-4 flex items-center justify-center shrink-0" aria-hidden="true">
                          <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                        </span>
                        <span className="text-xs sm:text-sm">{PROFILE.availability}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Clean contact link list */}
                  <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Email row with copy button */}
                    <div className="rounded-2xl border border-[#1E293B] hover:border-[#00A8FF]/45 bg-[#0D1117]/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-colors">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="group flex items-center gap-3.5 min-w-0"
                      >
                        <span className="w-10 h-10 rounded-xl bg-[#00A8FF]/10 border border-[#00A8FF]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                          <MailIcon className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                            Email
                          </div>
                          <div className="text-sm sm:text-[15px] font-medium text-[#F1F5F9] group-hover:text-[#38BDF8] truncate transition-colors">
                            {PROFILE.email}
                          </div>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center justify-center gap-1.5 self-start sm:self-center rounded-lg border border-[#1E293B] hover:border-[#00A8FF]/50 bg-[#131922] px-3 py-1.5 text-xs font-medium text-[#F1F5F9] transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedEmail ? (
                          <>
                            <CheckIcon className="w-3.5 h-3.5 text-[#38BDF8]" />
                            <span className="text-[#38BDF8]">Copied</span>
                          </>
                        ) : (
                          <>
                            <CopyIcon className="w-3.5 h-3.5 text-[#94A3B8]" />
                            <span>Copy email</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Website */}
                    <a
                      href={PROFILE.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-[#1E293B] hover:border-[#00A8FF]/45 bg-[#0D1117]/80 p-4 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-[#131922] border border-[#1E293B] group-hover:border-[#00A8FF]/40 flex items-center justify-center text-[#38BDF8] shrink-0 transition-colors">
                          <GlobeIcon className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                            Website
                          </div>
                          <div className="text-sm sm:text-[15px] font-medium text-[#F1F5F9] group-hover:text-[#38BDF8] truncate transition-colors">
                            {PROFILE.website}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRightIcon className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] shrink-0 transition-colors" />
                    </a>

                    {/* LinkedIn */}
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-[#1E293B] hover:border-[#00A8FF]/45 bg-[#0D1117]/80 p-4 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-[#131922] border border-[#1E293B] group-hover:border-[#00A8FF]/40 flex items-center justify-center text-[#38BDF8] shrink-0 transition-colors">
                          <LinkedinIcon className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                            LinkedIn
                          </div>
                          <div className="text-sm sm:text-[15px] font-medium text-[#F1F5F9] group-hover:text-[#38BDF8] truncate transition-colors">
                            {PROFILE.linkedin}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRightIcon className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] shrink-0 transition-colors" />
                    </a>

                    {/* GitHub */}
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl border border-[#1E293B] hover:border-[#00A8FF]/45 bg-[#0D1117]/80 p-4 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-[#131922] border border-[#1E293B] group-hover:border-[#00A8FF]/40 flex items-center justify-center text-[#38BDF8] shrink-0 transition-colors">
                          <GithubIcon className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
                            GitHub
                          </div>
                          <div className="text-sm sm:text-[15px] font-medium text-[#F1F5F9] group-hover:text-[#38BDF8] truncate transition-colors">
                            {PROFILE.github}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRightIcon className="w-4 h-4 text-[#64748B] group-hover:text-[#38BDF8] shrink-0 transition-colors" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Compact, restrained footer */}
      <footer className="relative z-10 border-t border-[#1E293B] bg-[#0D1117]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.
          </p>
          <p className="font-mono text-[11px] text-[#64748B]">
            {PROFILE.tagline}
          </p>
        </div>
      </footer>

      {/* Interactive Project Concept Preview Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
