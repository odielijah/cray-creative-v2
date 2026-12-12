import LenisProvider from "./components/providers/lenis-provider";
import PageTransitionProvider from "./components/providers/page-transition-provider";
import ConditionalFooter from "./components/layout/conditional-footer";
import Navbar from "./components/layout/navbar";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LenisProvider>
      <PageTransitionProvider>
        <Navbar />
        <div className="relative isolate z-0">
          {children}
          <ConditionalFooter />
        </div>
      </PageTransitionProvider>
    </LenisProvider>
  );
}
