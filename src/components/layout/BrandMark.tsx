import { cn } from "@/lib/utils";

/* Same traced paths as Mascot; evenodd makes the eye cutouts show the background. */
const BODY = [
  "M83.2 84.2L85.1 84.4L85.3 86.7L75.4 168.1L125.2 172.8L126.2 173L126.8 173.7L126.8 219.5L98.9 235.8L67.1 232.4L56.2 231L55 230.3L55.4 166.3L56.6 95.6L57.3 94.2Z",
  "M262.7 94.2L263.4 95.6L264.6 166.3L265 230.3L263.8 231L252.9 232.4L221.1 235.8L193.2 219.5L193.2 173.7L193.8 173L194.8 172.8L244.6 168.1L234.7 86.7L234.9 84.4L236.8 84.2Z",
  "M134.6 202.3L187 202.3L187 232.4L134.6 232.4Z",
].join("");
const EYE_LEFT = "M84.1 184.7L98.4 185.8L98.4 199.6L91.9 204.6L83.9 203.3Z";
const EYE_RIGHT = "M236.1 203.3L228.1 204.6L221.6 199.6L221.6 185.8L235.9 184.7Z";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 320" aria-hidden="true" focusable="false" className={cn("h-auto w-full", className)}>
      <path d={BODY + EYE_LEFT + EYE_RIGHT} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
