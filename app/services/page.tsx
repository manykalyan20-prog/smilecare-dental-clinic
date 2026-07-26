import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dental Services",
  description:
    "Explore SmileCare Dental Clinic services including root canal treatment, dental implants, braces & orthodontics, teeth whitening, and preventive dental care in Tirupati.",
  keywords: [
    "Dental Services Tirupati",
    "Root Canal Treatment",
    "Dental Implants",
    "Braces and Orthodontics",
    "Teeth Whitening",
    "Preventive Dentistry",
  ],
};
export default function ServicesPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">
        Our Dental Services
      </h1>

      <p className="text-lg leading-8 mb-8">
        We provide a wide range of dental treatments using modern technology
        and personalized care.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-lg">
        <li>Dental Implants</li>
        <li>Root Canal Treatment</li>
        <li>Teeth Whitening</li>
        <li>Braces & Orthodontics</li>
        <li>Dental Check-ups</li>
        <li>Cosmetic Dentistry</li>
      </ul>
    </main>
  );
}