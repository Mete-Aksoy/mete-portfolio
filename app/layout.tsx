import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Muhammet Mete Aksoy | Elektrik-Elektronik Mühendisliği & Savunma Teknolojileri",
  description:
    "Muhammet Mete Aksoy — Karadeniz Teknik Üniversitesi Elektrik-Elektronik Mühendisliği. Otonom İHA, Yer Kontrol İstasyonu (GCS), Elektronik Harp, PCB Tasarımı ve Yazılım Projeleri.",
  openGraph: {
    title: "Muhammet Mete Aksoy — Mühendislik Portfolyosu",
    description:
      "Otonom İHA sistemleri, çift İHA ve roket yer kontrol istasyonları (GCS), elektronik harp, PCB tasarımı ve yazılım projeleri.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${jakarta.variable} ${playfair.variable} antialiased selection:bg-[#FD6E88]/25 selection:text-[#072D59]`}>
        {children}
      </body>
    </html>
  );
}
