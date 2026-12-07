import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
};

const sizeMap = {
  sm: { box: "h-7 w-7", text: "text-base" },
  md: { box: "h-8 w-8", text: "text-lg" },
  lg: { box: "h-10 w-10", text: "text-xl" },
};

export function LoanPilotLogo({ className, size = "md", showTagline = false }: LogoProps) {
  const s = sizeMap[size];
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center rounded-xl shadow-sm",
          s.box,
        )}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="lp-brand-grad"
              x1="8"
              y1="6"
              x2="56"
              y2="58"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FB923C" />
              <stop offset="48%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#lp-brand-grad)" />
          <path
            d="M17 24C17 20.6863 19.6863 18 23 18H41C44.3137 18 47 20.6863 47 24V40C47 43.3137 44.3137 46 41 46H23C19.6863 46 17 43.3137 17 40V24Z"
            fill="white"
            fillOpacity="0.16"
            stroke="white"
            strokeWidth="2.6"
          />
          <path d="M17 26H47" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
          <path
            d="M25.5 36.2L30.2 40.5L39.5 30.8"
            stroke="white"
            strokeWidth="3.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-bold tracking-tight text-foreground", s.text)}>
          Loan<span className="text-primary">Pilot</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[10px] font-medium tracking-wide text-muted-foreground">
            Instant Loan Approval
          </span>
        )}
      </span>
    </span>
  );
}
