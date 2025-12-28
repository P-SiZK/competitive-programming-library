type Props = {
  children: React.ReactNode;
};

export function Main({ children }: Props) {
  return <main className="flex min-w-0 flex-1 flex-col gap-4">{children}</main>;
}
