import type { Metadata, Viewport } from "next";
import { StructuredData } from "@/components/structured-data";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071a3d"
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Fizyoterapist Samet Yücel | Fizik Tedavi ve Rehabilitasyon",
  description:
    "Ağrı yönetimi, ortopedik rehabilitasyon ve kişiye özel egzersiz programlarıyla hareket kalitenizi artırın. Fizyoterapist Samet Yücel ile online ve yüz yüze danışmanlık.",
  keywords: [
    "fizyoterapist",
    "fizik tedavi",
    "rehabilitasyon",
    "manuel terapi",
    "randevu"
  ],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Fizyoterapist Samet Yücel | Fizik Tedavi ve Rehabilitasyon",
    description:
      "Ağrı yönetimi, ortopedik rehabilitasyon ve kişiye özel egzersiz programlarıyla hareket kalitenizi artırın.",
    url: "/",
    siteName: "Fizyoterapist Samet Yücel",
    locale: "tr_TR",
    type: "website",
    images: [
      {
        url: "/hero-clinic.png",
        width: 1200,
        height: 630,
        alt: "Fizyoterapi kliniği"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fizyoterapist Samet Yücel | Fizik Tedavi ve Rehabilitasyon",
    description:
      "Ağrı yönetimi, ortopedik rehabilitasyon ve kişiye özel egzersiz programlarıyla hareket kalitenizi artırın.",
    images: ["/hero-clinic.png"]
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: [{ url: "/logo-live-v4.png", type: "image/png" }],
    apple: [{ url: "/logo-live-v4.png", type: "image/png" }]
  },
  appleWebApp: {
    capable: true,
    title: "Fzt. Samet Yücel",
    statusBarStyle: "black-translucent"
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
