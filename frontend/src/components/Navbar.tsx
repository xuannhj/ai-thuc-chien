import { ArrowUpRight, Layers } from "lucide-react";

/**
 * Sticky top navigation bar with quick jumps to team members and contact section.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-85"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-base font-bold tracking-tight sm:text-lg">
            Nexus Agile Pod
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="flex shrink-0 items-center gap-3 sm:gap-6">
          <a
            href="#team-members"
            className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
          >
            Đội ngũ
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            <span>Liên hệ</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}
