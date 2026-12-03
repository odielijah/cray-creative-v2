import Navbar from "@/app/(marketing)/components/layout/navbar";
import LenisProvider from "@/app/(marketing)/components/providers/lenis-provider";
import StatusPage from "@/app/(marketing)/components/shared/status-page";

const GlobalNotFound = () => {
  return (
    <>
      <title>Page not found — Cray Creative</title>
      <Navbar />
      <LenisProvider>
        <main className="mx-auto min-h-screen w-full max-w-page px-6 pt-30">
          <StatusPage title="404" lines={["Page not found"]} />
        </main>
      </LenisProvider>
    </>
  );
};

export default GlobalNotFound;
