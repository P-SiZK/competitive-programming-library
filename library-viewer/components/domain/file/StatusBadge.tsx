import { MaterialSymbol } from "~/components/ui/MaterialSymbol";
import type { VerificationStatus } from "~/types/library";

type Props = {
  status: VerificationStatus;
  showLabel?: boolean;
  className?: string;
};

const STATUS_CONFIG = {
  verified: {
    icon: "check_circle",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    label: "VERIFIED",
  },
  failed: {
    icon: "cancel",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/20",
    label: "FAILED",
  },
  skipped: {
    icon: "construction",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
    border: "border-yellow-500/20",
    label: "SKIPPED",
  },
  not_tested: {
    icon: "help",
    color: "text-zinc-400",
    bg: "bg-zinc-500/10",
    border: "border-zinc-500/20",
    label: "NOT TESTED",
  },
} as const;

export function StatusBadge({
  status,
  showLabel = true,
  className = "",
}: Props) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.not_tested;

  if (showLabel) {
    return (
      <span
        className={`flex items-center gap-1.5 rounded-full border px-2 py-1 font-semibold text-xs tracking-wider ${config.border} ${config.bg} ${config.color} ${className}`}
      >
        <MaterialSymbol size={22} fill={true}>
          {config.icon}
        </MaterialSymbol>
        {config.label}
      </span>
    );
  }

  return (
    <span
      className={`flex items-center justify-center ${config.color} ${className}`}
      title={config.label}
      aria-describedby={config.label}
    >
      <MaterialSymbol size={22} fill={true}>
        {config.icon}
      </MaterialSymbol>
    </span>
  );
}
