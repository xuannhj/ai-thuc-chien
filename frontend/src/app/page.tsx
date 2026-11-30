import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <section id="team-members" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Thành viên nòng cốt
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            4 vai trò phối hợp xuyên suốt vòng đời phát triển phần mềm.
          </p>
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
