import { Manjari } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const manjari = Manjari({
  subsets: ["latin"],
  weight: ["100", "400", "700"],
  variable: "--font-manjari",
});

export const metadata = {
  title: {
    default: "Trademark Ignition | Protect Your Brand with Confidence",
    template: "%s | Trademark Ignition",
  },
  description:
    "Expert trademark registration, brand protection, and legal services. Secure your business identity with Trademark Ignition.",
  keywords: ["trademark", "brand protection", "legal registration", "business identity"],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manjari.variable} font-manjari antialiased`} suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
