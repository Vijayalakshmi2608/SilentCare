import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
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
      <title>Silent Sentinel Logo</title>
      <path d="M16.5 8.5c-1.8-1.8-4.2-2.8-6.7-2.8-4.2 0-7.8 2.5-9.3 6" />
      <path d="M7.5 15.5c1.8 1.8 4.2 2.8 6.7 2.8 4.2 0 7.8-2.5 9.3-6" />
      <path d="m15 5 2.5 2.5" />
      <path d="m9 19-2.5-2.5" />
    </svg>
  );
}
