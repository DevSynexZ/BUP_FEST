import Navbar from "@/components/shared/Navbar";
import { GeistPixelSquare } from "geist/font/pixel";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistPixelSquare.variable}`}>
      <body className="antialiased selection:bg-accent-cyan/60">
        {/* Soft Ambient CRT Screen Line Overlay */}
        <div className="pointer-events-none fixed inset-0 z-50 bg-[linear-gradient(rgba(43, 144, 216, 0.87)_50%,rgba(50, 147, 216, 0.78)_50%)] bg-[length:100%_4px] opacity-30" />
        
        <Navbar />
        <main className="relative pt-28">{children}</main>
      </body>
    </html>
  );
}