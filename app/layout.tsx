import "./globals.css";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Providers } from "./providers";

const sans = Figtree({ subsets: ["latin"], variable: "--font-sans" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });

export const metadata = {
  title: "PharmaInc",
  description: "Healthcare, medication, and delivery in one place.",
};

// Status bar / browser chrome match the white header; content may run under the notch.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#147446" />
        <meta name="msapplication-TileColor" content="#147446" />
      </head>
      <body>
        <Providers>
          <Navbar />
          <main className="min-h-[100dvh]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
