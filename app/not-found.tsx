import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{ background: "var(--bg)", minHeight: "100vh" }}
      className="flex flex-col items-center justify-center px-6"
    >
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">🗄️</div>
        <h1 className="text-2xl font-bold text-white mb-3">Page not found</h1>
        <p className="text-sm mb-8" style={{ color: "#64748b" }}>
          This route doesn&apos;t exist. Head back to the curriculum.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90"
          style={{ background: "#2563eb" }}
        >
          Back to Curriculum
        </Link>
      </div>
    </div>
  );
}
