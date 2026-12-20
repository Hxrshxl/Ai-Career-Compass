import { Check } from "lucide-react";
import Frame from "./frame";

const options = ["A hash map", "A min-heap", "A stack", "A linked list"];
const scores = [40, 55, 50, 70, 80, 90];

export default function InterviewMock() {
  return (
    <Frame title="/interview/mock · Question 4 of 10">
      <p className="font-medium text-white">Which structure gives you the smallest item in O(1) and inserts in O(log n)?</p>
      <div className="mt-4 grid gap-2">
        {options.map((o) => {
          const right = o === "A min-heap";
          return (
            <div
              key={o}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm ${
                right ? "border-compass-teal bg-compass-teal/10 text-white" : "border-compass-line text-compass-mute"
              }`}
            >
              {o}
              {right && <Check className="h-4 w-4 text-compass-teal" />}
            </div>
          );
        })}
      </div>
      <p className="mt-4 rounded-xl bg-compass-raised p-3 text-xs leading-relaxed text-compass-mute">
        <span className="text-white">Why:</span> the smallest item sits at the root, and an insert only sifts up one branch.
      </p>

      <div className="mt-5 flex items-end gap-2">
        {scores.map((s, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <div
              className={`w-full rounded-t ${i === scores.length - 1 ? "bg-compass-gold" : "bg-compass-line"}`}
              style={{ height: `${s * 0.6}px` }}
            />
            <span className="text-[10px] text-compass-mute">{s}%</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}
