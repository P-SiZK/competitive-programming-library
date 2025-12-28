type Props = {
  children: React.ReactNode;
};

export function SidebarInformation({ children }: Props) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-8 xl:sticky xl:top-20 xl:w-80">
      {children}
    </aside>
  );
}
