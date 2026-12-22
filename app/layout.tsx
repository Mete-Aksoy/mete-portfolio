import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Muhammet Mete Aksoy | Elektrik-Elektronik Mühendisliği & Savunma Teknolojileri",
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
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
