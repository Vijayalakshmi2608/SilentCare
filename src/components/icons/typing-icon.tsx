import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function TypingIcon(props: SVGProps<SVGSVGElement>) {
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
      <path d="M7 12h2l1-3h4l1 3h2" />
      <path d="M7 15h10" />
      <path d="M10 9v6" />
      <path d="M14 9v6" />
    </svg>
  );
}
