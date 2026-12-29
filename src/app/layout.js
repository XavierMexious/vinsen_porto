import { Press_Start_2P, Geist } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/providers/LanguageProvider";

const displayFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

const bodyFont = Geist({
  subsets: ["latin"],
  variable: "--font-body-face",
  display: "swap",
});

export const metadata = {
  title: "Vinsensius Adrian Wijaya — IT Developer & Network Engineer",
  description:
    "Portfolio of Vinsensius Adrian Wijaya (Xavier): IT developer and network technician building internal applications and managing plant infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
