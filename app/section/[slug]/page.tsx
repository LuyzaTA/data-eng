import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculum, getSectionBySlug, getTotalLessons } from "@/lib/curriculum";

export async function generateStaticParams() {
  return curriculum.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const section = getSectionBySlug(slug);
  if (!section) return {};
  return {
    title: `${section.title} — Data Engineering MBA`,
    description: section.description,
  };
}

export default async function SectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const section = getSectionBySlug(slug);
  if (!section) notFound();

  const idx  = curriculum.findIndex((s) => s.slug === slug);
  const prev = idx > 0 ? curriculum[idx - 1] : null;
  const next = idx < curriculum.length - 1 ? curriculum[idx + 1] : null;

  let totalMinutes = 0;
  section.modules.forEach((m) => m.lessons.forEach((l) => { totalMinutes += parseInt(l.duration); }));
  const totalLessons = getTotalLessons(section);

  return (
    <>
      {/* ── MOBILE top nav ────────────────────────────────── */}
      <div
        className="lg:hidden flex items-center gap-2 px-5 h-12 text-xs sticky top-14 z-30 backdrop-blur-md"
        style={{ borderBottom: "1px solid #1c1c1f", background: "rgba(9,9,11,0.9)" }}
      >
        <Link href="/" style={{ color: "#52525b" }}>🛠️ DE</Link>
        <span style={{ color: "#27272a" }}>/</span>
        <span style={{ color: "#a1a1aa" }} className="truncate">{section.title}</span>
      </div>

      <article className="max-w-3xl mx-auto px-6 lg:px-10 py-12 pb-24">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs mb-10" style={{ color: "#3f3f46" }}>
          <Link href="/" className="hover:text-zinc-400 transition-colors">Home</Link>
          <span>/</span>
          <span style={{ color: "#71717a" }}>{section.title}</span>
        </nav>

        {/* ── SECTION HERO ─────────────────────────────────── */}
        <div className="mb-10">
          {/* Number + emoji */}
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: `${section.accent}12`, border: `1px solid ${section.accent}25` }}
            >
              {section.emoji}
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold mb-0.5" style={{ color: section.accent }}>
                Section #{section.number}
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">{section.title}</h1>
            </div>
          </div>

          <p className="text-sm leading-relaxed mb-6" style={{ color: "#71717a" }}>
            {section.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-7">
            {section.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-xs font-medium"
                style={{
                  background: `${section.accent}0e`,
                  color: section.accent,
                  border: `1px solid ${section.accent}20`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Stats strip */}
          <div
            className="flex items-center gap-8 py-4 px-5 rounded-xl"
            style={{ background: "#0c0c0e", border: "1px solid #1c1c1f" }}
          >
            {[
              { v: section.modules.length, l: "Modules" },
              { v: totalLessons, l: "Lessons" },
              { v: `${Math.round(totalMinutes / 60)}h ${totalMinutes % 60}m`, l: "Duration" },
            ].map(({ v, l }) => (
              <div key={l}>
                <div className="text-lg font-bold text-white">{v}</div>
                <div className="text-[11px]" style={{ color: "#52525b" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── MODULES ──────────────────────────────────────── */}
        <div className="space-y-8">
          {section.modules.map((module, mi) => (
            <div key={module.slug}>
              {/* Module label */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: `${section.accent}15`, color: section.accent }}
                >
                  {mi + 1}
                </div>
                <h2 className="text-sm font-semibold text-white">{module.title}</h2>
                <div className="h-px flex-1" style={{ background: "#1c1c1f" }} />
                <span className="text-xs flex-shrink-0" style={{ color: "#3f3f46" }}>
                  {module.lessons.length} lesson{module.lessons.length !== 1 ? "s" : ""}
                </span>
              </div>

              {/* Lesson rows */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid #1c1c1f" }}
              >
                {module.lessons.map((lesson, li) => {
                  const href = `/section/${section.slug}/${module.slug}/${lesson.slug}`;
                  const isLast = li === module.lessons.length - 1;
                  return (
                    <Link
                      key={lesson.slug}
                      href={href}
                      className="group flex items-start gap-4 px-5 py-4 transition-all hover:bg-white/[0.025]"
                      style={{ borderBottom: !isLast ? "1px solid #131315" : "none" }}
                    >
                      {/* Lesson number */}
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold flex-shrink-0 mt-0.5 transition-colors"
                        style={{
                          background: "#131315",
                          color: "#3f3f46",
                          border: "1px solid #1c1c1f",
                        }}
                      >
                        {li + 1}
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* Title row */}
                        <div className="flex items-start justify-between gap-4 mb-1">
                          <h3
                            className="text-sm font-semibold text-white leading-snug group-hover:text-blue-400 transition-colors"
                          >
                            {lesson.title}
                          </h3>
                          <div className="flex items-center gap-3 flex-shrink-0 mt-0.5">
                            <span className="text-xs" style={{ color: "#3f3f46" }}>
                              {lesson.duration}
                            </span>
                            <svg
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                              width="13" height="13" viewBox="0 0 14 14" fill="none"
                            >
                              <path d="M3 7h8M7 3l4 4-4 4" stroke={section.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        </div>

                        <p className="text-xs leading-relaxed mb-2.5" style={{ color: "#52525b" }}>
                          {lesson.description}
                        </p>

                        {/* Tool chips */}
                        {lesson.tools && (
                          <div className="flex flex-wrap gap-1">
                            {lesson.tools.map((t) => (
                              <span
                                key={t}
                                className="px-2 py-0.5 rounded text-[10px]"
                                style={{ background: "#131315", color: "#52525b" }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* ── PREV / NEXT ───────────────────────────────────── */}
        <div
          className="flex items-center justify-between mt-14 pt-6"
          style={{ borderTop: "1px solid #1c1c1f" }}
        >
          {prev ? (
            <Link
              href={`/section/${prev.slug}`}
              className="group flex items-center gap-3 text-sm transition-all"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors group-hover:bg-white/[0.06]"
                style={{ border: "1px solid #1c1c1f" }}
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <path d="M11 7H3M7 3L3 7l4 4" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div className="text-[10px]" style={{ color: "#3f3f46" }}>Previous</div>
                <div className="font-medium" style={{ color: "#a1a1aa" }}>
                  {prev.emoji} {prev.title}
                </div>
              </div>
            </Link>
          ) : (
            <Link
              href="/"
              className="flex items-center gap-2 text-xs transition-colors hover:text-zinc-400"
              style={{ color: "#3f3f46" }}
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <path d="M11 7H3M7 3L3 7l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back to Home
            </Link>
          )}

          {next && (
            <Link
              href={`/section/${next.slug}`}
              className="group flex items-center gap-3 text-sm transition-all text-right"
            >
              <div>
                <div className="text-[10px]" style={{ color: "#3f3f46" }}>Next</div>
                <div className="font-medium" style={{ color: "#a1a1aa" }}>
                  {next.emoji} {next.title}
                </div>
              </div>
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors group-hover:bg-white/[0.06]"
                style={{ border: "1px solid #1c1c1f" }}
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="#71717a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>
          )}
        </div>
      </article>
    </>
  );
}
