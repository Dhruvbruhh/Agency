import { cn } from "@/lib/utils";

interface GhostPillButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  "aria-label"?: string;
}

export function GhostPillButton({ children, className, href, ...props }: GhostPillButtonProps) {
  const classes = cn(
    "inline-flex h-48 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/[0.14] bg-white/[0.04] px-24 font-sans text-sm font-medium text-almost-white/90 backdrop-blur-md transition-colors hover:border-white/30 hover:text-almost-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-violet/60",
    className,
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
