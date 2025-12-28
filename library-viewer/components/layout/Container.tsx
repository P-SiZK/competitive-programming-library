type Props = {
  children: React.ReactNode;
};

export function Container({ children }: Props) {
  return (
    <div className="flex w-full flex-1 flex-col gap-8 px-6 py-10 md:flex-row">
      {children}
    </div>
  );
}
