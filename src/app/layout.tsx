import type { Metadata } from "next";
import localFont from "next/font/local";
import { Barlow, Bebas_Neue, Sora, Google_Sans } from "next/font/google";
import SplashScreen from "@/app/(marketing)/components/shared/splash-screen";
import CustomCursor from "@/app/(marketing)/components/shared/custom-cursor";
import "./globals.css";

const mango_grotesque_semibold = localFont({
  src: "/fonts/MangoGrotesque-SemiBold.woff2",
  variable: "--font-mango-grotesque-semibold",
});

const mango_grotesque_regular = localFont({
  src: "/fonts/MangoGrotesque-Regular.woff2",
  variable: "--font-mango-grotesque-regular",
});

const bebas_neue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: ["400"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  style: ["normal"],
});

const google_sans = Google_Sans({
  variable: "--font-google-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  adjustFontFallback: false,
  fallback: ["system-ui", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Cray Creative",
  description:
    "Cray Creative is a creative agency that helps businesses grow and succeed.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${mango_grotesque_regular.variable} ${mango_grotesque_semibold.variable} ${bebas_neue.variable} ${barlow.variable} ${sora.variable}  ${google_sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SplashScreen>{children}</SplashScreen>
        <CustomCursor />
      </body>
    </html>
  );
}
