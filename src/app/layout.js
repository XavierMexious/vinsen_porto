import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata = {
  title: "Vinsensius Adrian Wijaya — IT Developer & Network Engineer",
  description:
    "Portfolio of Vinsensius Adrian Wijaya (Xavier): IT developer and network technician building internal applications and managing plant infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
