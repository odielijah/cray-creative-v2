import Navbar from "@/app/(marketing)/components/layout/navbar";
import LenisProvider from "@/app/(marketing)/components/providers/lenis-provider";
import StatusPage from "@/app/(marketing)/components/shared/status-page";

// Site-wide 404. Next sends some URLs here directly instead of through the
// (pages) catch-all, e.g. "/404" itself in production builds. This file only
// gets the root layout, so it adds the navbar and page padding that the
// (marketing) and (pages) layouts would normally provide.
const GlobalNotFound = () => {
  return (
    <>
      {/* Next ignores metadata exports in not-found files; React moves this
          <title> into <head>. */}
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
