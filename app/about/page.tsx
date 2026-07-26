import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about SmileCare Dental Clinic in Tirupati, our experienced dentists, modern equipment, and commitment to quality dental care.",
  keywords: [
    "About SmileCare Dental Clinic",
    "Dentist in Tirupati",
    "Dental Clinic Andhra Pradesh",
    "Experienced Dentists",
  ],
};
export default function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">
        About SmileCare Dental Clinic
      </h1>

      <p className="text-lg leading-8">
        SmileCare Dental Clinic is dedicated to providing high-quality dental
        care using modern technology and experienced dentists. Our mission is
        to help every patient achieve a healthy and confident smile through
        personalized treatment and compassionate care.
      </p>
    </main>
  );
}