import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <h1 className={cn("font-headline text-xl font-bold text-primary tracking-tight", className)}>
      নেতাverse<span className="text-accent">.ai</span>
    </h1>
  );
}
