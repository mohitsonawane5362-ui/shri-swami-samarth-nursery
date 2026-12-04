import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "हिरवाई — घराघरात निसर्ग, प्रत्येक अंगणात हिरवाई.",
  description:
    "आपल्या परिसरात उपलब्ध असलेली सुंदर, निरोगी आणि विविध प्रकारची झाडे आता सहज खरेदी करा. थेट व्हॉट्सअॅपवर संपर्क साधा.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="mr" className={notoDevanagari.variable}>
      <body className="font-sans antialiased bg-cream text-ink min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
