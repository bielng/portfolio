import { cn } from "../lib/utils";

export const Terminal = ({ className }: { className?: string }) => (
  <iframe
    src="/terminal.html"
    title="Taban's interactive terminal"
    loading="lazy"
    className={cn("block w-full h-[min(740px,85dvh)] border-0 rounded-lg bg-black", className)}
  />
);
