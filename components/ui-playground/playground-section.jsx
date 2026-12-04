export function PlaygroundSection({ id, title, description, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-4 space-y-4 rounded-xl bg-white p-4 text-neutral-800 ring-1 ring-neutral-800/10"
    >
      <header className="space-y-1">
        <h2 className="text-base font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-slate-500">{description}</p>
        )}
      </header>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

export function SampleGroup({ label, children }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      {children}
    </div>
  );
}
