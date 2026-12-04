import { cn } from "@/lib/utils";

interface FilledActionButtonProps {
  children: React.ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  "aria-label"?: string;
}

export function FilledActionButton({
  children,
  className,
  href,
  ...props
}: FilledActionButtonProps) {
  const classes = cn(
    "inline-flex h-48 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-signal-violet to-[#8b3fdb] px-24 font-sans text-sm font-medium text-almost-white transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(175,80,255,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-violet/60",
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
