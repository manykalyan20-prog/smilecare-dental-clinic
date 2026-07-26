import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dental Implants",
  description:
    "Get high-quality dental implants in Tirupati for a natural-looking and long-lasting smile replacement.",
  keywords: [
    "Dental Implants Tirupati",
    "Tooth Replacement",
    "Implant Dentist",
    "Smile Restoration",
  ],
};
export default function DentalImplantsPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">
        Dental Implants
      </h1>

      <p className="text-lg leading-8">
        Dental implants are a permanent solution for replacing missing teeth.
        At SmileCare Dental Clinic, we use advanced implant technology to
        restore your smile, improve chewing ability, and maintain healthy jaw
        bone structure.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Benefits
      </h2>

      <ul className="list-disc pl-6 space-y-2">
        <li>Natural appearance</li>
        <li>Long-lasting solution</li>
        <li>Improves chewing and speech</li>
        <li>Preserves jaw bone health</li>
      </ul>
    </main>
  );
}