import { ArrowDown, Mail, Sparkles } from "lucide-react";

interface HeroSectionProps {
  teamName?: string;
  slogan?: string;
  description?: string;
}

const DEFAULT_TEAM = {
  teamName: "Nexus Agile Pod",
  slogan: "Đội ngũ kỹ thuật tinh gọn, chuyển giao sản phẩm số tốc độ và chuẩn mực",
  description:
    "Nhóm gồm 4 chuyên môn hạt nhân (PM, BA, FE, BE) phối hợp chặt chẽ theo quy trình Agile/SDLC, sẵn sàng đồng hành từ giai đoạn làm rõ yêu cầu, kiến trúc hệ thống đến hiện thực hóa giao diện tương tác cao.",
};

const CORE_PILLARS = [
  { label: "PM", name: "Product & Delivery" },
  { label: "BA", name: "Business Analysis" },
  { label: "FE", name: "Frontend Engineering" },
  { label: "BE", name: "Backend Architecture" },
] as const;

/**
 * Hero / About section presenting team identity, slogan, work philosophy, and smooth-scroll CTAs.
 */
export function HeroSection({
  teamName = DEFAULT_TEAM.teamName,
  slogan = DEFAULT_TEAM.slogan,
  description = DEFAULT_TEAM.description,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-indigo-50/35 to-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 sm:text-sm">
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Open SDLC Team · 4 Core Disciplines</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.15]">
            {teamName}
          </h1>

          <p className="mt-4 text-lg font-semibold leading-snug text-indigo-700 sm:text-2xl">
            {slogan}
          </p>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#team-members"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:text-base"
            >
              <span>Khám phá đội ngũ</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 sm:text-base"
            >
              <Mail className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              <span>Liên hệ hợp tác</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.label}
              className="rounded-2xl border border-slate-200/90 bg-white/90 p-4 shadow-xs"
            >
              <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold tracking-wide text-indigo-700">
                {pillar.label}
              </span>
              <p className="mt-2.5 text-sm font-medium text-slate-700">
                {pillar.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
