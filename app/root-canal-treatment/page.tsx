import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Root Canal Treatment",
  description:
    "Professional root canal treatment in Tirupati with advanced technology for painless and effective dental care.",
  keywords: [
    "Root Canal Treatment Tirupati",
    "RCT",
    "Painless Root Canal",
    "Dentist Tirupati",
  ],
};
export default function RootCanalTreatmentPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">
        Root Canal Treatment
      </h1>

      <p className="text-lg leading-8">
        Root canal treatment helps save infected or damaged teeth by removing
        the infected pulp, cleaning the tooth, and sealing it to prevent future
        infection.
      </p>

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Benefits
      </h2>

      <ul className="list-disc pl-6 space-y-2">
        <li>Relieves severe tooth pain</li>
        <li>Saves your natural tooth</li>
        <li>Prevents the spread of infection</li>
        <li>Restores normal chewing function</li>
      </ul>
    </main>
  );
}