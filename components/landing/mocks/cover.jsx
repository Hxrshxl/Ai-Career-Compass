import Frame from "./frame";

export default function CoverMock() {
  return (
    <Frame title="/ai-cover-letter/new">
      <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs uppercase tracking-wider text-compass-mute">Job description</p>
          <div className="mt-2 space-y-2 rounded-xl border border-compass-line bg-compass-raised p-3 text-xs text-compass-mute">
            <p className="font-medium text-white">Backend Engineer · Fintech</p>
            <p>Build reliable payment services in Node.js…</p>
            <p>Experience with PostgreSQL and queues…</p>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-compass-mute">Your letter</p>
          <div className="mt-2 space-y-2 rounded-xl border border-compass-line bg-white p-4 text-[13px] leading-relaxed text-slate-700">
            <p>Dear Hiring Manager,</p>
            <p>
              Reliable payment services are what I&apos;ve been building: Node.js APIs on PostgreSQL, with retries and
              queues so a failed payout never goes unnoticed…
            </p>
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-full rounded bg-slate-200" />
              <div className="h-1.5 w-4/5 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}
