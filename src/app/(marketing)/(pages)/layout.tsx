export default function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // max-w-page + mx-auto: content stops growing at 3000px and stays centred.
    <main className="mx-auto min-h-screen w-full max-w-page px-6 pt-30">
      {children}
    </main>
  );
}
