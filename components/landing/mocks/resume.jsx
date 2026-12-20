import { Sparkles } from "lucide-react";
import Frame from "./frame";

export default function ResumeMock() {
  return (
    <Frame title="/resume · Experience">
      <p className="text-xs uppercase tracking-wider text-compass-mute">Before</p>
      <p className="mt-2 rounded-xl border border-compass-line bg-compass-raised p-3 text-sm text-compass-mute line-through decoration-compass-rose/60">
        Worked on backend APIs for the payments team.
      </p>

      <div className="my-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-compass-line" />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-compass-gold/15 px-3 py-1 text-xs font-medium text-compass-gold">
          <Sparkles className="h-3.5 w-3.5" /> Improve with AI
        </span>
        <span className="h-px flex-1 bg-compass-line" />
      </div>

      <p className="text-xs uppercase tracking-wider text-compass-mute">After</p>
      <p className="mt-2 rounded-xl border border-compass-teal/40 bg-compass-teal/5 p-3 text-sm leading-relaxed text-white">
        Designed and shipped REST APIs in Node.js and PostgreSQL for the payments team, owning the refund and payout
        endpoints and cutting failed payouts by <span className="rounded bg-compass-gold/20 px-1 text-compass-gold">[X%]</span>.
      </p>
      <p className="mt-3 text-xs text-compass-mute">
        No number given, so it leaves a placeholder for you instead of inventing one.
      </p>
    </Frame>
  );
}
