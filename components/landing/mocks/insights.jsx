import Frame from "./frame";

const roles = [
  { role: "Frontend Engineer", min: 85, median: 125, max: 180 },
  { role: "Backend Engineer", min: 95, median: 140, max: 200 },
  { role: "Data Engineer", min: 100, median: 145, max: 210 },
  { role: "ML Engineer", min: 120, median: 175, max: 260 },
];
const MAX = 280;

export default function InsightsMock() {
  return (
    <Frame title="/dashboard · Technology › Software">
      <div className="mb-5 grid grid-cols-3 gap-3">
        {[
          ["Demand", "High", "text-compass-teal"],
          ["Growth", "+12%", "text-compass-gold"],
          ["Outlook", "Positive", "text-white"],
        ].map(([label, value, tone]) => (
          <div key={label} className="rounded-xl border border-compass-line bg-compass-raised p-3">
            <p className="text-[11px] uppercase tracking-wider text-compass-mute">{label}</p>
            <p className={`mt-1 font-display text-lg font-semibold ${tone}`}>{value}</p>
          </div>
        ))}
      </div>

      <p className="mb-3 text-xs uppercase tracking-wider text-compass-mute">Salary range ($K a year)</p>
      <div className="space-y-3">
        {roles.map((r) => (
          <div key={r.role} className="grid grid-cols-[120px_1fr] items-center gap-3 text-xs sm:grid-cols-[140px_1fr]">
            <span className="truncate text-compass-mute">{r.role}</span>
            <div className="relative h-2.5 rounded-full bg-compass-line">
              <div
                className="absolute h-full rounded-full bg-gradient-to-r from-compass-teal/60 to-compass-gold/80"
                style={{ left: `${(r.min / MAX) * 100}%`, width: `${((r.max - r.min) / MAX) * 100}%` }}
              />
              <div
                className="absolute -top-1 h-[18px] w-[3px] rounded bg-white"
                style={{ left: `${(r.median / MAX) * 100}%` }}
                title={`Median ${r.median}`}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 mb-2 text-xs uppercase tracking-wider text-compass-mute">Skills to learn next</p>
      <div className="flex flex-wrap gap-2">
        {["TypeScript", "System design", "AWS", "Kubernetes", "LLM apps"].map((s) => (
          <span key={s} className="rounded-full border border-compass-line px-2.5 py-1 text-xs text-white">
            {s}
          </span>
        ))}
      </div>
    </Frame>
  );
}
