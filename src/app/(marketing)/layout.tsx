import LenisProvider from "./components/providers/lenis-provider";
import ConditionalFooter from "./components/layout/conditional-footer";
import Navbar from "./components/layout/navbar";
import PageTransition from "./components/shared/page-transition";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />

      <LenisProvider>
        <PageTransition>{children}</PageTransition>
      </LenisProvider>

      <ConditionalFooter />
    </>
  );
}
