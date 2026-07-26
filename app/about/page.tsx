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

  <p className="text-lg leading-8 mb-8">
    SmileCare Dental Clinic in Tirupati is committed to providing high-quality
    dental care using modern technology and experienced dentists. We help
    patients achieve healthy, confident smiles through personalized and
    affordable dental treatments.
  </p>

  <h2 className="text-2xl font-bold mb-4">Our Mission</h2>

  <p className="leading-8 mb-8">
    Our mission is to deliver safe, comfortable, and advanced dental care while
    ensuring every patient receives the best possible treatment experience.
  </p>

  <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>

  <ul className="list-disc pl-6 space-y-2">
    <li>Experienced Dentists</li>
    <li>Modern Dental Equipment</li>
    <li>Affordable Treatment</li>
    <li>Personalized Patient Care</li>
    <li>Comfortable Clinic Environment</li>
  </ul>
</main>
  );
}