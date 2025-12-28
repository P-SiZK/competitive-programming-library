import { twMerge } from "tailwind-merge";

type Props = {
  children: string;
  className?: string;
  fill?: boolean;
  size?: 12 | 14 | 16 | 18 | 20 | 22 | 24;
};

export const MaterialSymbol = ({
  children,
  className,
  fill,
  size = 16,
}: Props) => {
  return (
    <span
      className={twMerge(
        "material-symbols-outlined inline-block shrink-0 overflow-hidden align-middle",
        className,
      )}
      style={{
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}`,
        fontSize: size,
        width: size,
        height: size,
      }}
      aria-hidden="true"
    >
      {children}
    </span>
  );
};
