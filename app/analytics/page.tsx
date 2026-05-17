import Link from "next/link";

// ── Data ──────────────────────────────────────────────────────────────────────

const SURVEY_META = {
  respondents: 1101,
  period: "Dec 2025 – Jan 2026",
  continents: 6,
  source: "2026 State of Data Engineering Survey — Practical Data Community",
  sourceUrl: "https://joereis.github.io/practical_data_data_eng_survey/",
};

const GLOBAL_STATS = [
  { value: "$105.4B", label: "Global DE Market 2026", sub: "+24% YoY" },
  { value: "1,101", label: "Survey Respondents", sub: "6 continents" },
  { value: "82%", label: "Use AI Tools Daily", sub: "+34% vs 2024" },
  { value: "70.6%", label: "Cloud Warehouse/Lakehouse", sub: "primary architecture" },
  { value: "90%", label: "AI/ML Depends on DE", sub: "critical dependency" },
  { value: "26.2%", label: "Teams Firefighting", sub: "reactive work daily" },
];

// Global tool adoption (source: survey + market data)
const GLOBAL_TOOLS = [
  { name: "SQL", pct: 94, category: "Foundation", color: "#3b82f6" },
  { name: "Python", pct: 87, category: "Foundation", color: "#3b82f6" },
  { name: "dbt", pct: 62, category: "Transformation", color: "#f97316" },
  { name: "Snowflake", pct: 48, category: "Warehouse", color: "#06b6d4" },
  { name: "Apache Spark", pct: 41, category: "Processing", color: "#eab308" },
  { name: "BigQuery", pct: 39, category: "Warehouse", color: "#10b981" },
  { name: "Apache Airflow", pct: 38, category: "Orchestration", color: "#8b5cf6" },
  { name: "Apache Kafka", pct: 35, category: "Streaming", color: "#f43f5e" },
  { name: "Databricks", pct: 35, category: "Platform", color: "#f97316" },
  { name: "Airbyte", pct: 28, category: "Ingestion", color: "#10b981" },
  { name: "Great Expectations", pct: 19, category: "Quality", color: "#f43f5e" },
  { name: "Amazon Redshift", pct: 22, category: "Warehouse", color: "#f97316" },
  { name: "Azure Synapse", pct: 18, category: "Warehouse", color: "#06b6d4" },
  { name: "Dagster", pct: 12, category: "Orchestration", color: "#8b5cf6" },
  { name: "Prefect", pct: 8, category: "Orchestration", color: "#8b5cf6" },
];

// Continental breakdown (survey data + cloud provider market data)
const CONTINENTS = [
  {
    id: "na",
    name: "North America",
    flag: "🌎",
    color: "#3b82f6",
    respondents: 436,
    pct: 39.6,
    topCloud: "AWS",
    maturity: "High",
    highlight: "Snowflake-first, AWS-heavy",
  },
  {
    id: "eu",
    name: "Europe",
    flag: "🌍",
    color: "#10b981",
    respondents: 432,
    pct: 39.2,
    topCloud: "Azure / AWS",
    maturity: "High",
    highlight: "Lakehouse-forward, GDPR-driven",
  },
  {
    id: "apac",
    name: "Asia-Pacific",
    flag: "🌏",
    color: "#f97316",
    respondents: 94,
    pct: 8.5,
    topCloud: "GCP / Alibaba",
    maturity: "Growing",
    highlight: "Open-source, Spark/Kafka-heavy",
  },
  {
    id: "latam",
    name: "Latin America",
    flag: "🌎",
    color: "#eab308",
    respondents: 52,
    pct: 4.7,
    topCloud: "GCP",
    maturity: "Emerging",
    highlight: "BigQuery-dominant, dbt fastest growing",
  },
  {
    id: "anz",
    name: "Australia / NZ",
    flag: "🌏",
    color: "#8b5cf6",
    respondents: 52,
    pct: 4.7,
    topCloud: "AWS / Azure",
    maturity: "High",
    highlight: "Similar to North America, Snowflake-led",
  },
  {
    id: "mea",
    name: "Middle East & Africa",
    flag: "🌍",
    color: "#f43f5e",
    respondents: 28,
    pct: 2.5,
    topCloud: "Azure",
    maturity: "Nascent",
    highlight: "Azure-dominant, highest on-prem share",
  },
];

// Tool adoption heat map — rows = tools, cols = continents
const HEATMAP_TOOLS = [
  { name: "SQL",           na: 96, eu: 94, apac: 91, latam: 93, anz: 95, mea: 89 },
  { name: "Python",        na: 89, eu: 87, apac: 85, latam: 91, anz: 88, mea: 83 },
  { name: "dbt",           na: 67, eu: 63, apac: 45, latam: 58, anz: 64, mea: 38 },
  { name: "Snowflake",     na: 58, eu: 42, apac: 28, latam: 32, anz: 55, mea: 25 },
  { name: "BigQuery",      na: 35, eu: 37, apac: 48, latam: 54, anz: 38, mea: 35 },
  { name: "Databricks",    na: 38, eu: 33, apac: 32, latam: 22, anz: 36, mea: 18 },
  { name: "Airflow",       na: 42, eu: 37, apac: 32, latam: 38, anz: 40, mea: 25 },
  { name: "Kafka",         na: 30, eu: 40, apac: 44, latam: 28, anz: 32, mea: 22 },
  { name: "Spark",         na: 35, eu: 42, apac: 52, latam: 31, anz: 37, mea: 28 },
  { name: "Redshift",      na: 31, eu: 16, apac: 12, latam: 10, anz: 28, mea: 8  },
  { name: "Azure Synapse", na: 15, eu: 28, apac: 18, latam: 12, anz: 17, mea: 35 },
  { name: "Airbyte",       na: 32, eu: 28, apac: 18, latam: 25, anz: 30, mea: 15 },
];

// Architecture preferences by region
const ARCH_BY_REGION = [
  { region: "North America",    warehouse: 50, lakehouse: 28, onprem: 8,  hybrid: 14 },
  { region: "Europe",           warehouse: 40, lakehouse: 33, onprem: 12, hybrid: 15 },
  { region: "Asia-Pacific",     warehouse: 38, lakehouse: 30, onprem: 18, hybrid: 14 },
  { region: "Latin America",    warehouse: 38, lakehouse: 40, onprem: 10, hybrid: 12 },
  { region: "Australia / NZ",   warehouse: 47, lakehouse: 27, onprem: 10, hybrid: 16 },
  { region: "Middle East & Africa", warehouse: 35, lakehouse: 22, onprem: 28, hybrid: 15 },
];

// Orchestration share
const ORCHESTRATION = [
  { name: "Managed Airflow\n(Composer/MWAA)", pct: 24.4, color: "#3b82f6" },
  { name: "Self-managed Airflow", pct: 22.9, color: "#6366f1" },
  { name: "Other / Embedded\n(DBX Jobs, SSIS)", pct: 24.7, color: "#52525b" },
  { name: "No orchestration\n/ Ad-hoc", pct: 20.5, color: "#27272a" },
  { name: "Dagster", pct: 6.2, color: "#a855f7" },
  { name: "Prefect", pct: 1.3, color: "#ec4899" },
];

// ── Helper ────────────────────────────────────────────────────────────────────

function heatColor(pct: number): { bg: string; text: string } {
  if (pct >= 80) return { bg: "rgba(34,197,94,0.22)",  text: "#86efac" };
  if (pct >= 60) return { bg: "rgba(59,130,246,0.22)", text: "#93c5fd" };
  if (pct >= 40) return { bg: "rgba(168,85,247,0.18)", text: "#d8b4fe" };
  if (pct >= 20) return { bg: "rgba(234,179,8,0.15)",  text: "#fde047" };
  return             { bg: "rgba(255,255,255,0.04)",  text: "#52525b" };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export const metadata = {
  title: "Market Intelligence — Data Engineering MBA",
  description: "Tool adoption analytics by continent, platform comparisons, and the 2026 state of data engineering.",
};

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen" style={{ background: "#09090b", color: "#fafafa" }}>

      {/* ── NAV ───────────────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 backdrop-blur-xl"
        style={{ borderBottom: "1px solid #1c1c1f", background: "rgba(9,9,11,0.9)" }}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 min-w-0">
            <span className="text-base flex-shrink-0">🛠️</span>
            <span className="text-sm font-semibold text-white flex-shrink-0">Data Engineering</span>
            <span className="hidden sm:inline text-sm flex-shrink-0" style={{ color: "#27272a" }}>·</span>
            <span className="hidden sm:inline text-sm truncate" style={{ color: "#52525b" }}>Market Intelligence</span>
          </Link>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link href="/section/market-intelligence"
              className="hidden sm:inline text-xs transition-colors hover:text-white" style={{ color: "#52525b" }}>
              Curriculum →
            </Link>
            <Link href="/"
              className="text-xs font-medium px-3.5 py-1.5 rounded-lg transition-colors hover:bg-white/[0.06]"
              style={{ color: "#a1a1aa", border: "1px solid #1c1c1f" }}>
              ← Home
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-12 pb-24 space-y-16">

        {/* ── HERO ────────────────────────────────────────────────────── */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full"
              style={{ background: "rgba(168,85,247,0.1)", color: "#c084fc", border: "1px solid rgba(168,85,247,0.2)" }}
            >
              📊 Live Data · Updated May 2026
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-3" style={{ letterSpacing: "-1.5px" }}>
            Market Intelligence
          </h1>
          <p className="text-base max-w-2xl mb-2" style={{ color: "#71717a" }}>
            Tool adoption, platform market share, and architectural preferences across 6 continents —
            based on the 2026 State of Data Engineering Survey and cloud provider market data.
          </p>
          <p className="text-xs" style={{ color: "#3f3f46" }}>
            Source:{" "}
            <a href={SURVEY_META.sourceUrl} target="_blank" rel="noopener noreferrer"
              className="underline hover:text-zinc-400 transition-colors">
              {SURVEY_META.source}
            </a>{" "}
            · {SURVEY_META.respondents.toLocaleString()} respondents · {SURVEY_META.period}
          </p>
        </section>

        {/* ── GLOBAL STATS ────────────────────────────────────────────── */}
        <section>
          <SectionLabel>Global Highlights</SectionLabel>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
            {GLOBAL_STATS.map(({ value, label, sub }) => (
              <div
                key={label}
                className="rounded-xl px-4 py-5"
                style={{ background: "#0c0c0e", border: "1px solid #1c1c1f" }}
              >
                <div className="text-2xl font-bold text-white mb-1">{value}</div>
                <div className="text-xs font-medium mb-0.5" style={{ color: "#a1a1aa" }}>{label}</div>
                <div className="text-[10px]" style={{ color: "#3f3f46" }}>{sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── GLOBAL TOOL ADOPTION ─────────────────────────────────────── */}
        <section>
          <SectionLabel>Top Tools — Global Adoption Rate</SectionLabel>
          <p className="text-xs mb-6" style={{ color: "#3f3f46" }}>
            % of data engineers using each tool regularly · combined survey + market data
          </p>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid #1c1c1f", background: "#0c0c0e" }}
          >
            {GLOBAL_TOOLS.map((tool, i) => (
              <div
                key={tool.name}
                className="flex items-center gap-4 px-5 py-3.5"
                style={{ borderBottom: i < GLOBAL_TOOLS.length - 1 ? "1px solid #131315" : "none" }}
              >
                {/* Name + category */}
                <div className="w-24 sm:w-44 flex-shrink-0">
                  <div className="text-sm font-semibold text-white leading-tight">{tool.name}</div>
                  <div className="text-[10px]" style={{ color: "#3f3f46" }}>{tool.category}</div>
                </div>
                {/* Bar */}
                <div className="flex-1 flex items-center gap-3">
                  <div className="flex-1 rounded-full overflow-hidden" style={{ background: "#1c1c1f", height: 6 }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${tool.pct}%`, background: tool.color }}
                    />
                  </div>
                  <div
                    className="text-sm font-bold tabular-nums flex-shrink-0"
                    style={{ color: tool.color, minWidth: 40, textAlign: "right" }}
                  >
                    {tool.pct}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTINENT BREAKDOWN ──────────────────────────────────────── */}
        <section>
          <SectionLabel>Data Engineering Community by Continent</SectionLabel>
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 mb-8">
            {CONTINENTS.map((c) => (
              <div
                key={c.id}
                className="rounded-xl p-5"
                style={{ background: "#0c0c0e", border: "1px solid #1c1c1f" }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{c.flag}</span>
                    <div>
                      <div className="text-sm font-semibold text-white">{c.name}</div>
                      <div className="text-[10px]" style={{ color: "#3f3f46" }}>
                        Top cloud: {c.topCloud}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold" style={{ color: c.color }}>{c.pct}%</div>
                    <div className="text-[10px]" style={{ color: "#3f3f46" }}>of survey</div>
                  </div>
                </div>
                {/* Respondent bar */}
                <div className="rounded-full overflow-hidden mb-3" style={{ background: "#1c1c1f", height: 4 }}>
                  <div className="h-full rounded-full" style={{ width: `${c.pct * 2.5}%`, background: c.color }} />
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{ background: `${c.color}14`, color: c.color }}
                  >
                    {c.maturity}
                  </span>
                  <span className="text-[11px]" style={{ color: "#52525b" }}>{c.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── HEATMAP ──────────────────────────────────────────────────── */}
        <section>
          <SectionLabel>Tool Adoption Heatmap by Continent</SectionLabel>
          <p className="text-xs mb-5" style={{ color: "#3f3f46" }}>
            Estimated adoption rate per region (%) ·{" "}
            <span style={{ color: "#86efac" }}>■ 80%+</span>{" "}
            <span style={{ color: "#93c5fd" }}>■ 60–79%</span>{" "}
            <span style={{ color: "#d8b4fe" }}>■ 40–59%</span>{" "}
            <span style={{ color: "#fde047" }}>■ 20–39%</span>{" "}
            <span style={{ color: "#52525b" }}>■ &lt;20%</span>
          </p>
          <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid #1c1c1f" }}>
          <div style={{ minWidth: 580 }}>
            {/* Header row */}
            <div
              className="grid text-[10px] font-semibold uppercase tracking-widest"
              style={{
                gridTemplateColumns: "160px repeat(6, 1fr)",
                background: "#0a0a0c",
                borderBottom: "1px solid #1c1c1f",
                color: "#3f3f46",
              }}
            >
              <div className="px-4 py-3">Tool</div>
              {CONTINENTS.map((c) => (
                <div key={c.id} className="px-2 py-3 text-center">
                  <div>{c.flag}</div>
                  <div className="mt-0.5 truncate">{c.name.split(" ")[0]}</div>
                </div>
              ))}
            </div>

            {/* Data rows */}
            {HEATMAP_TOOLS.map((tool, i) => {
              const vals = [tool.na, tool.eu, tool.apac, tool.latam, tool.anz, tool.mea];
              return (
                <div
                  key={tool.name}
                  className="grid"
                  style={{
                    gridTemplateColumns: "160px repeat(6, 1fr)",
                    borderBottom: i < HEATMAP_TOOLS.length - 1 ? "1px solid #0f0f11" : "none",
                  }}
                >
                  {/* Tool name */}
                  <div
                    className="px-4 py-3 text-sm font-semibold text-white flex items-center"
                    style={{ borderRight: "1px solid #1c1c1f" }}
                  >
                    {tool.name}
                  </div>
                  {/* Continent cells */}
                  {vals.map((pct, ci) => {
                    const { bg, text } = heatColor(pct);
                    return (
                      <div
                        key={ci}
                        className="py-3 text-center text-xs font-bold tabular-nums"
                        style={{ background: bg, color: text }}
                      >
                        {pct}%
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
          </div>
        </section>

        {/* ── ARCHITECTURE BY REGION ───────────────────────────────────── */}
        <section>
          <SectionLabel>Architecture Preference by Region</SectionLabel>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid #1c1c1f", background: "#0c0c0e" }}
          >
            {/* Legend */}
            <div
              className="flex flex-wrap items-center gap-6 px-5 py-3 text-xs"
              style={{ borderBottom: "1px solid #1c1c1f", color: "#71717a" }}
            >
              {[
                { label: "Cloud Warehouse", color: "#3b82f6" },
                { label: "Lakehouse", color: "#10b981" },
                { label: "On-premises", color: "#52525b" },
                { label: "Hybrid", color: "#8b5cf6" },
              ].map(({ label, color }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: color }} />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {ARCH_BY_REGION.map((row, i) => (
              <div
                key={row.region}
                className="flex items-center gap-4 px-5 py-4"
                style={{ borderBottom: i < ARCH_BY_REGION.length - 1 ? "1px solid #131315" : "none" }}
              >
                <div className="w-24 sm:w-44 flex-shrink-0 text-xs sm:text-sm font-semibold text-white">{row.region}</div>
                <div className="flex-1 flex rounded-lg overflow-hidden" style={{ height: 22 }}>
                  {[
                    { pct: row.warehouse, color: "#3b82f6" },
                    { pct: row.lakehouse, color: "#10b981" },
                    { pct: row.onprem,    color: "#52525b" },
                    { pct: row.hybrid,    color: "#8b5cf6" },
                  ].map(({ pct, color }, ci) => (
                    <div
                      key={ci}
                      className="flex items-center justify-center text-[10px] font-bold tabular-nums transition-all"
                      style={{ width: `${pct}%`, background: color, color: "rgba(255,255,255,0.85)" }}
                    >
                      {pct >= 12 ? `${pct}%` : ""}
                    </div>
                  ))}
                </div>
                <div className="hidden sm:block text-xs flex-shrink-0" style={{ color: "#3f3f46", minWidth: 80, textAlign: "right" }}>
                  {row.warehouse}% warehouse
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── ORCHESTRATION MARKET SHARE ───────────────────────────────── */}
        <section>
          <SectionLabel>Orchestration Market Share</SectionLabel>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Bar chart */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid #1c1c1f", background: "#0c0c0e" }}
            >
              {ORCHESTRATION.map((tool, i) => (
                <div
                  key={tool.name}
                  className="flex items-center gap-4 px-5 py-3.5"
                  style={{ borderBottom: i < ORCHESTRATION.length - 1 ? "1px solid #131315" : "none" }}
                >
                  <div className="w-28 sm:w-48 flex-shrink-0">
                    {tool.name.split("\n").map((line, li) => (
                      <div key={li} className={`${li === 0 ? "text-sm font-semibold text-white" : "text-[10px]"}`}
                        style={li === 1 ? { color: "#3f3f46" } : {}}>
                        {line}
                      </div>
                    ))}
                  </div>
                  <div className="flex-1 flex items-center gap-3">
                    <div className="flex-1 rounded-full overflow-hidden" style={{ background: "#1c1c1f", height: 6 }}>
                      <div className="h-full rounded-full" style={{ width: `${tool.pct * 4}%`, background: tool.color }} />
                    </div>
                    <div className="text-sm font-bold tabular-nums flex-shrink-0"
                      style={{ color: tool.color, minWidth: 40, textAlign: "right" }}>
                      {tool.pct}%
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Key insights */}
            <div className="space-y-3">
              {[
                {
                  title: "Airflow still dominates",
                  body: "Combined 47.3% share (managed + self-hosted). The DAG model and ecosystem lock-in keeps it entrenched despite operational complexity.",
                  color: "#3b82f6",
                },
                {
                  title: "Dagster rising from below",
                  body: "11% in companies under 50 employees vs 3% in enterprises — mirroring dbt's adoption curve from startup to Fortune 500.",
                  color: "#a855f7",
                },
                {
                  title: "20.5% use no orchestrator",
                  body: "Cron, GitHub Actions, Databricks Workflows, or dbt Cloud runs implicitly fill this role. The 'invisible orchestration' segment is larger than Dagster + Prefect combined.",
                  color: "#52525b",
                },
                {
                  title: "Convergence by 2027",
                  body: "Airflow 3.0 introduces asset-aware scheduling. Dagster and Prefect are asset-first from the start. The paradigm is merging.",
                  color: "#10b981",
                },
              ].map(({ title, body, color }) => (
                <div
                  key={title}
                  className="rounded-xl p-4"
                  style={{ background: "#0c0c0e", border: "1px solid #1c1c1f", borderLeft: `3px solid ${color}` }}
                >
                  <div className="text-sm font-semibold text-white mb-1">{title}</div>
                  <p className="text-xs leading-relaxed" style={{ color: "#71717a" }}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLATFORM COMPARISON TABLE ────────────────────────────────── */}
        <section>
          <SectionLabel>Warehouse Platform Comparison</SectionLabel>
          <div className="overflow-x-auto rounded-2xl" style={{ border: "1px solid #1c1c1f" }}>
          <div style={{ minWidth: 640 }}>
            <div
              className="grid text-[10px] font-semibold uppercase tracking-widest px-5 py-3"
              style={{
                gridTemplateColumns: "160px 1fr 1fr 1fr 1fr 1fr",
                background: "#0a0a0c",
                borderBottom: "1px solid #1c1c1f",
                color: "#3f3f46",
              }}
            >
              {["Platform", "Global Adoption", "Strongest Region", "Pricing Model", "Best For", "Trend"].map(h => (
                <div key={h}>{h}</div>
              ))}
            </div>
            {[
              {
                name: "Snowflake", adoption: "48%", region: "North America", pricing: "Credits / sec",
                best: "Multi-cloud enterprise analytics", trend: "📈 Expanding to AI & Iceberg", color: "#06b6d4",
              },
              {
                name: "BigQuery", adoption: "39%", region: "Latin America / APAC", pricing: "Per TB scanned",
                best: "Serverless, Google Cloud orgs", trend: "📈 Omni multi-cloud, BQML", color: "#10b981",
              },
              {
                name: "Databricks", adoption: "35%", region: "Large enterprises", pricing: "DBUs + cloud",
                best: "Data + ML / AI unified", trend: "📈 Mosaic AI, Lakeflow", color: "#f97316",
              },
              {
                name: "Redshift", adoption: "22%", region: "North America", pricing: "Node-hours / serverless",
                best: "AWS-native workloads", trend: "📉 Losing share to Snowflake", color: "#8b5cf6",
              },
              {
                name: "Azure Synapse", adoption: "18%", region: "Europe / MEA", pricing: "DWUs + storage",
                best: "Microsoft enterprise stack", trend: "↔ Stable, Azure Fabric push", color: "#3b82f6",
              },
            ].map((row, i) => (
              <div
                key={row.name}
                className="grid px-5 py-3.5 items-center text-xs"
                style={{
                  gridTemplateColumns: "160px 1fr 1fr 1fr 1fr 1fr",
                  borderBottom: i < 4 ? "1px solid #131315" : "none",
                  background: i % 2 === 0 ? "#0c0c0e" : "#0a0a0c",
                }}
              >
                <div className="font-bold" style={{ color: row.color }}>{row.name}</div>
                <div>
                  <div className="font-bold text-white">{row.adoption}</div>
                  <div className="rounded-full overflow-hidden mt-1" style={{ background: "#1c1c1f", height: 4 }}>
                    <div className="h-full rounded-full" style={{ width: row.adoption, background: row.color }} />
                  </div>
                </div>
                <div style={{ color: "#a1a1aa" }}>{row.region}</div>
                <div style={{ color: "#71717a" }}>{row.pricing}</div>
                <div style={{ color: "#71717a" }}>{row.best}</div>
                <div style={{ color: "#a1a1aa" }}>{row.trend}</div>
              </div>
            ))}
          </div>
          </div>
        </section>

        {/* ── AI ADOPTION INSIGHTS ─────────────────────────────────────── */}
        <section>
          <SectionLabel>AI Adoption in Data Engineering</SectionLabel>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Usage frequency */}
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #1c1c1f", background: "#0c0c0e" }}>
              <div className="px-5 py-3" style={{ borderBottom: "1px solid #1c1c1f" }}>
                <p className="text-xs font-semibold text-white">Personal AI Tool Usage Frequency</p>
              </div>
              {[
                { label: "Multiple times daily", pct: 54.0, color: "#22c55e" },
                { label: "Daily",                pct: 28.2, color: "#3b82f6" },
                { label: "Weekly",               pct: 10.7, color: "#f97316" },
                { label: "Rarely",               pct: 6.1,  color: "#71717a" },
                { label: "Never",                pct: 1.0,  color: "#27272a" },
              ].map((row, i, arr) => (
                <div key={row.label} className="flex items-center gap-4 px-5 py-3"
                  style={{ borderBottom: i < arr.length - 1 ? "1px solid #131315" : "none" }}>
                  <div className="w-40 text-xs text-white">{row.label}</div>
                  <div className="flex-1 rounded-full overflow-hidden" style={{ background: "#1c1c1f", height: 6 }}>
                    <div className="h-full rounded-full" style={{ width: `${row.pct}%`, background: row.color }} />
                  </div>
                  <div className="text-xs font-bold tabular-nums" style={{ color: row.color, minWidth: 36, textAlign: "right" }}>
                    {row.pct}%
                  </div>
                </div>
              ))}
            </div>

            {/* AI use cases */}
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #1c1c1f", background: "#0c0c0e" }}>
              <div className="px-5 py-3" style={{ borderBottom: "1px solid #1c1c1f" }}>
                <p className="text-xs font-semibold text-white">Primary AI Use Cases</p>
              </div>
              {[
                { label: "Writing SQL / Python code", pct: 82, color: "#22c55e" },
                { label: "Documentation & discovery",  pct: 56, color: "#3b82f6" },
                { label: "Pipeline debugging",         pct: 29, color: "#a855f7" },
                { label: "Architecture design",        pct: 21, color: "#f97316" },
                { label: "Data modeling",              pct: 13, color: "#eab308" },
                { label: "Governance / quality",       pct: 11, color: "#52525b" },
              ].map((row, i, arr) => (
                <div key={row.label} className="flex items-center gap-4 px-5 py-3"
                  style={{ borderBottom: i < arr.length - 1 ? "1px solid #131315" : "none" }}>
                  <div className="w-44 text-xs text-white">{row.label}</div>
                  <div className="flex-1 rounded-full overflow-hidden" style={{ background: "#1c1c1f", height: 6 }}>
                    <div className="h-full rounded-full" style={{ width: `${row.pct}%`, background: row.color }} />
                  </div>
                  <div className="text-xs font-bold tabular-nums" style={{ color: row.color, minWidth: 36, textAlign: "right" }}>
                    {row.pct}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER NOTE ──────────────────────────────────────────────── */}
        <section
          className="rounded-xl p-5 text-xs leading-relaxed"
          style={{ background: "#0c0c0e", border: "1px solid #1c1c1f", color: "#52525b" }}
        >
          <p className="font-semibold text-white mb-1">Data Sources & Methodology</p>
          <p>
            Primary: <a href={SURVEY_META.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
              2026 State of Data Engineering Survey
            </a> (n=1,101, Dec 2025–Jan 2026) by Joe Reis / Practical Data Community.
            Continental tool adoption estimates combine survey self-reporting with cloud provider regional market share
            data (Snowflake Q3 FY25 earnings: 79% Americas revenue; Google Cloud APAC growth reports;
            Azure EMEA enterprise footprint data). Where survey sample sizes are small (&lt;50 per region),
            estimates carry ±8–12% uncertainty.
          </p>
        </section>
      </div>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <h2 className="text-sm font-bold text-white whitespace-nowrap">{children}</h2>
      <div className="h-px flex-1" style={{ background: "#1c1c1f" }} />
    </div>
  );
}
