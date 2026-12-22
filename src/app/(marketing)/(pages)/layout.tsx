export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto min-h-screen w-full px-3 pt-25 md:px-5 md:pt-30">
      {children}
    </main>
  );
}
