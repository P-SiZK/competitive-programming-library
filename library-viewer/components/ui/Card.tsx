import { twMerge } from "tailwind-merge";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        "overflow-hidden rounded-lg border border-border-dark bg-surface-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge(
        "border-border-dark border-b bg-surface-card px-5 py-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
