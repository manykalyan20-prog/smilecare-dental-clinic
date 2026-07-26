import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Teeth Whitening",
  description:
    "Professional teeth whitening services in Tirupati for a brighter and more confident smile.",
  keywords: [
    "Teeth Whitening Tirupati",
    "Smile Whitening",
    "Cosmetic Dentistry",
    "Professional Whitening",
  ],
};
export default function TeethWhiteningPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">
        Teeth Whitening
      </h1>

      <p className="text-lg leading-8">
        Teeth whitening is a safe and effective cosmetic dental treatment that
        removes stains and discoloration, giving you a brighter and more
        confident smile.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Benefits
      </h2>

      <ul className="list-disc pl-6 space-y-2">
        <li>Brighter and whiter teeth</li>
        <li>Boosts self-confidence</li>
        <li>Quick and painless procedure</li>
        <li>Safe professional treatment</li>
      </ul>
    </main>
  );
}