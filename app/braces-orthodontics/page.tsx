import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Braces & Orthodontics",
  description:
    "Straighten your teeth with modern braces and orthodontic treatment at SmileCare Dental Clinic.",
  keywords: [
    "Braces Tirupati",
    "Orthodontics",
    "Teeth Alignment",
    "Dental Braces",
  ],
};
export default function BracesOrthodonticsPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">
        Braces & Orthodontics
      </h1>

      <p className="text-lg leading-8">
        Orthodontic treatment helps correct crooked teeth, bite problems, and
        jaw alignment. We offer modern braces and clear aligner options to help
        you achieve a healthy, well-aligned smile.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Benefits
      </h2>

      <ul className="list-disc pl-6 space-y-2">
        <li>Straightens misaligned teeth</li>
        <li>Improves bite and jaw alignment</li>
        <li>Enhances smile appearance</li>
        <li>Supports long-term oral health</li>
      </ul>
    </main>
  );
}