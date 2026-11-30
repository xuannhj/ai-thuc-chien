import { Github, Mail } from "lucide-react";

/**
 * Contact and team collaboration footer section (#contact).
 */
export function FooterSection() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="max-w-xl">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            Sẵn sàng hợp tác cùng Nexus Agile Pod?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Kết nối trực tiếp với đội ngũ qua Email hoặc xem mã nguồn dự án trên GitHub để trao đổi nhu cầu sản phẩm của bạn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="mailto:xuannhi.nguyenpham@gmail.com"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>xuannhi.nguyenpham@gmail.com</span>
          </a>
          <a
            href="https://github.com/xuannhj/ai-thuc-chien"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
