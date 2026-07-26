import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about dental treatments, appointments, root canal treatment, dental implants, braces, teeth whitening, and oral care at SmileCare Dental Clinic.",
  keywords: [
    "Dental FAQ",
    "Dentist Questions",
    "Root Canal FAQ",
    "Dental Implants FAQ",
    "Braces FAQ",
    "Teeth Whitening FAQ",
  ],
};

export default function FAQPage() {
  const faqs = [
    {
      question: "How often should I visit the dentist?",
      answer: "It is recommended to visit the dentist every 6 months for a routine check-up and cleaning.",
    },
    {
      question: "Is teeth whitening safe?",
      answer: "Yes. Professional teeth whitening performed by a dentist is safe and effective.",
    },
    {
      question: "How long does a root canal treatment take?",
      answer: "Most root canal treatments are completed in one or two visits depending on the condition of the tooth.",
    },
    {
      question: "Do dental implants last forever?",
      answer: "With proper oral hygiene and regular dental check-ups, dental implants can last many years.",
    },
  ];

  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-8">
        Frequently Asked Questions
      </h1>

      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div key={index} className="border rounded-lg p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-2">{faq.question}</h2>
            <p>{faq.answer}</p>
          </div>
        ))}
      </div>
    </main>
  );
}