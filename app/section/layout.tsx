import Sidebar from "@/components/Sidebar";

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "#09090b" }}>
      {/* Fixed sidebar — hidden on mobile, visible on lg+ */}
      <div className="hidden lg:block" style={{ width: 256 }}>
        <Sidebar />
      </div>
      {/* Main content pushed right of sidebar */}
      <main className="lg:pl-64 min-h-screen pt-14 lg:pt-0">{children}</main>
    </div>
  );
}
