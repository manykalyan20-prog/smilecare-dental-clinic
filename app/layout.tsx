import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://smilecare-dental-clinic.vercel.app"),

  title: {
    default: "SmileCare Dental Clinic | Best Dental Clinic in Tirupati",
    template: "%s | SmileCare Dental Clinic",
  },

  description:
    "SmileCare Dental Clinic in Tirupati offers dental checkups, root canal treatment, teeth whitening, dental implants, braces, and cosmetic dentistry with experienced dentists.",

  keywords: [
    "SmileCare Dental Clinic",
    "Dental Clinic Tirupati",
    "Best Dentist Tirupati",
    "Root Canal Treatment",
    "Teeth Whitening",
    "Dental Implants",
    "Braces Treatment",
    "Cosmetic Dentistry",
    "Emergency Dental Care",
    "Oral Health",
  ],

  authors: [
    {
      name: "SmileCare Dental Clinic",
    },
  ],

  creator: "SmileCare Dental Clinic",

  publisher: "SmileCare Dental Clinic",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "SmileCare Dental Clinic | Best Dental Clinic in Tirupati",
    description:
      "Professional dental care in Tirupati including dental implants, braces, teeth whitening, root canal treatment, and cosmetic dentistry.",
    url: "https://smilecare-dental-clinic.vercel.app",
    siteName: "SmileCare Dental Clinic",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SmileCare Dental Clinic",
    description:
      "Professional Dental Clinic in Tirupati providing complete dental care.",
  },

  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "SmileCare Dental Clinic",
              image:
                "https://smilecare-dental-clinic.vercel.app/images/clinic/clinic1.jpg",
              url: "https://smilecare-dental-clinic.vercel.app",
              telephone: "+91-9876543210",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Main Road",
                addressLocality: "Tirupati",
                addressRegion: "Andhra Pradesh",
                postalCode: "517501",
                addressCountry: "IN",
              },
              openingHours: "Mo-Sa 09:00-20:00",
              priceRange: "₹₹",
              medicalSpecialty: "Dentistry",
            }),
          }}
        />

        <Navbar />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}