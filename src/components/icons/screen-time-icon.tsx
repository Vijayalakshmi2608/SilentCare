import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function ScreenTimeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      className={cn("text-foreground", props.className)}
    >
      <circle cx="12" cy="12" r="10" fill="hsl(var(--primary) / 0.1)" stroke="hsl(var(--primary) / 0.2)" strokeWidth="1" />
      <rect x="7" y="5" width="10" height="14" rx="2" />
      <path d="M12 15h.01" />
    </svg>
  );
}
