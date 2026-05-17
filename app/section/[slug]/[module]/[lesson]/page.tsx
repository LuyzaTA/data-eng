import Link from "next/link";
import { notFound } from "next/navigation";
import { curriculum, getLessonBySlug } from "@/lib/curriculum";

export async function generateStaticParams() {
  const params: { slug: string; module: string; lesson: string }[] = [];
  curriculum.forEach((s) =>
    s.modules.forEach((m) =>
      m.lessons.forEach((l) =>
        params.push({ slug: s.slug, module: m.slug, lesson: l.slug })
      )
    )
  );
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; module: string; lesson: string }>;
}) {
  const { slug, module, lesson } = await params;
  const r = getLessonBySlug(slug, module, lesson);
  if (!r) return {};
  return {
    title: `${r.lesson.title} — Data Engineering MBA`,
    description: r.lesson.description,
  };
}

const allLessons = curriculum.flatMap((s) =>
  s.modules.flatMap((m) =>
    m.lessons.map((l) => ({
      sectionSlug: s.slug,
      moduleSlug: m.slug,
      lessonSlug: l.slug,
      title: l.title,
    }))
  )
);

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; module: string; lesson: string }>;
}) {
  const { slug, module: moduleSlug, lesson: lessonSlug } = await params;
  const result = getLessonBySlug(slug, moduleSlug, lessonSlug);
  if (!result) notFound();

  const { section, module, lesson } = result;

  const idx        = allLessons.findIndex(
    (l) => l.sectionSlug === slug && l.moduleSlug === moduleSlug && l.lessonSlug === lessonSlug
  );
  const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
  const nextLesson = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;

  return (
    <>
      {/* ── MOBILE breadcrumb ────────────────────────────── */}
      <div
        className="lg:hidden flex items-center gap-2 px-5 h-12 text-xs sticky top-14 z-30 backdrop-blur-md overflow-x-auto whitespace-nowrap"
        style={{ borderBottom: "1px solid #1c1c1f", background: "rgba(9,9,11,0.9)" }}
      >
        <Link href="/" style={{ color: "#52525b" }}>Home</Link>
        <span style={{ color: "#27272a" }}>/</span>
        <Link href={`/section/${section.slug}`} style={{ color: "#52525b" }}>{section.title}</Link>
        <span style={{ color: "#27272a" }}>/</span>
        <span style={{ color: "#a1a1aa" }} className="truncate">{lesson.title}</span>
      </div>

      <article className="max-w-2xl mx-auto px-6 lg:px-10 py-12 pb-24">

        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs mb-10" style={{ color: "#3f3f46" }}>
          <Link href="/" className="hover:text-zinc-500 transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/section/${section.slug}`} className="hover:text-zinc-500 transition-colors">
            {section.title}
          </Link>
          <span>/</span>
          <span style={{ color: "#71717a" }}>{module.title}</span>
        </nav>

        {/* ── LESSON HEADER ────────────────────────────────── */}
        <header className="mb-10">
          {/* Context pill */}
          <div className="flex items-center gap-2 mb-5">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full"
              style={{
                background: `${section.accent}10`,
                color: section.accent,
                border: `1px solid ${section.accent}22`,
              }}
            >
              {section.emoji} {section.title}
            </span>
            <span style={{ color: "#27272a" }}>·</span>
            <span className="text-xs" style={{ color: "#3f3f46" }}>{lesson.duration}</span>
          </div>

          <h1
            className="font-bold text-white leading-tight tracking-tight mb-4"
            style={{ fontSize: "clamp(22px, 4vw, 30px)", letterSpacing: "-0.5px" }}
          >
            {lesson.title}
          </h1>

          <p className="text-sm leading-relaxed" style={{ color: "#71717a" }}>
            {lesson.description}
          </p>
        </header>

        {/* ── KEY INFO ─────────────────────────────────────── */}
        {(lesson.concepts || lesson.tools) && (
          <div
            className="rounded-xl p-5 mb-10 grid sm:grid-cols-2 gap-6"
            style={{ background: "#0c0c0e", border: "1px solid #1c1c1f" }}
          >
            {lesson.concepts && (
              <div>
                <h3
                  className="text-[10px] font-bold uppercase tracking-widest mb-3"
                  style={{ color: section.accent }}
                >
                  Key Concepts
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {lesson.concepts.map((c) => (
                    <span
                      key={c}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{
                        background: `${section.accent}0c`,
                        color: section.accent,
                        border: `1px solid ${section.accent}1a`,
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {lesson.tools && (
              <div>
                <h3
                  className="text-[10px] font-bold uppercase tracking-widest mb-3"
                  style={{ color: "#34d399" }}
                >
                  Tools &amp; Technologies
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {lesson.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{
                        background: "rgba(52,211,153,0.07)",
                        color: "#6ee7b7",
                        border: "1px solid rgba(52,211,153,0.14)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── CONTENT ──────────────────────────────────────── */}
        <div className="space-y-0">
          {lesson.content.map((paragraph, i) => (
            <div
              key={i}
              className="flex gap-5 py-5"
              style={{ borderBottom: i < lesson.content.length - 1 ? "1px solid #131315" : "none" }}
            >
              {/* Left accent line */}
              <div className="flex flex-col items-center flex-shrink-0" style={{ width: 20 }}>
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                  style={{ background: `${section.accent}12`, color: section.accent }}
                >
                  {i + 1}
                </div>
                {i < lesson.content.length - 1 && (
                  <div className="flex-1 w-px mt-2" style={{ background: "#1c1c1f" }} />
                )}
              </div>

              <p className="text-sm leading-[1.8] flex-1" style={{ color: "#a1a1aa" }}>
                {paragraph}
              </p>
            </div>
          ))}
        </div>

        {/* ── BACK TO SECTION ──────────────────────────────── */}
        <div
          className="mt-12 rounded-xl p-5 flex items-center justify-between"
          style={{ background: "#0c0c0e", border: "1px solid #1c1c1f" }}
        >
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-widest mb-1" style={{ color: "#3f3f46" }}>
              Part of
            </p>
            <Link
              href={`/section/${section.slug}`}
              className="text-sm font-semibold transition-colors hover:opacity-80 block truncate"
              style={{ color: section.accent }}
            >
              {section.emoji} {section.title}
            </Link>
            <p className="text-xs truncate" style={{ color: "#52525b" }}>{module.title}</p>
          </div>
          <Link
            href={`/section/${section.slug}`}
            className="flex-shrink-0 ml-4 inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-lg transition-all hover:opacity-80"
            style={{
              background: `${section.accent}12`,
              color: section.accent,
              border: `1px solid ${section.accent}22`,
            }}
          >
            All lessons
          </Link>
        </div>

        {/* ── PREV / NEXT lesson ───────────────────────────── */}
        <div
          className="flex items-center justify-between mt-6 pt-6"
          style={{ borderTop: "1px solid #1c1c1f" }}
        >
          {prevLesson ? (
            <Link
              href={`/section/${prevLesson.sectionSlug}/${prevLesson.moduleSlug}/${prevLesson.lessonSlug}`}
              className="group flex items-center gap-3 max-w-[44%]"
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-white/[0.06]"
                style={{ border: "1px solid #1c1c1f" }}
              >
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M11 7H3M7 3L3 7l4 4" stroke="#52525b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-[10px]" style={{ color: "#3f3f46" }}>Prev</div>
                <div className="text-xs font-medium truncate" style={{ color: "#71717a" }}>
                  {prevLesson.title}
                </div>
              </div>
            </Link>
          ) : <div />}

          {nextLesson ? (
            <Link
              href={`/section/${nextLesson.sectionSlug}/${nextLesson.moduleSlug}/${nextLesson.lessonSlug}`}
              className="group flex items-center gap-3 max-w-[44%] text-right"
            >
              <div className="min-w-0">
                <div className="text-[10px]" style={{ color: "#3f3f46" }}>Next</div>
                <div className="text-xs font-medium truncate" style={{ color: "#71717a" }}>
                  {nextLesson.title}
                </div>
              </div>
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-white/[0.06]"
                style={{ border: "1px solid #1c1c1f" }}
              >
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M7 3l4 4-4 4" stroke="#52525b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>
          ) : <div />}
        </div>
      </article>
    </>
  );
}
