import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AOSProvider from "./components/AOSProvider";
import SplashScreen from "./components/SplashScreen";

export const metadata: Metadata = {
  title: "SmileCare Dental Clinic",
  description: "SmileCare Dental Clinic Website",
  applicationName: "SmileCare Dental Clinic",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <AOSProvider>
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

          <SplashScreen>
            <Navbar />

            <main className="flex-1">
              {children}
            </main>

            <Footer />
          </SplashScreen>

        </AOSProvider>
      </body>
    </html>
  );
}