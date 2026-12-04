import { ChevronRight } from "lucide-react";

export function AdminPageShell({ title, parent, children }) {
  return (
    <section className="flex flex-col gap-3">
      <header className="flex items-center gap-1 font-bold">
        <ChevronRight className="w-4" />
        {parent && (
          <p className="flex items-center gap-1 text-sm">
            {parent}
            <span>·</span>
          </p>
        )}
        <h1 className="text-sm">{title}</h1>
        <span className="ml-auto font-normal text-sm">2026-11-19 (금) 09:00 기준</span>
      </header>
      <hr className="border-gray-200" />
      <div className="bg-white">
        {children ?? "준비 중인 화면입니다."}
      </div>
    </section>
    
  );
}
