// Window chrome around each tool preview.
export default function Frame({ title, children }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-compass-line bg-compass-panel shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-compass-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-compass-rose/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-compass-gold/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-compass-teal/70" />
        <span className="ml-3 font-mono text-xs text-compass-mute">{title}</span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}
