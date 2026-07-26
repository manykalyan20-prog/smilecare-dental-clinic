import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact SmileCare Dental Clinic in Tirupati for appointments, dental consultations, emergency dental care, and treatment information.",
  keywords: [
    "Contact SmileCare Dental Clinic",
    "Dental Clinic Contact",
    "Dentist Appointment Tirupati",
    "Dental Consultation",
    "Emergency Dentist",
  ],
};

export default function ContactPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-6">
        Contact SmileCare Dental Clinic
      </h1>

      <p className="text-lg mb-8">
        Have questions or want to book an appointment? We'd be happy to help.
      </p>

      <div className="space-y-4 text-lg">
        <p>
          <strong>📍 Address:</strong> 18-2-245, Air Bypass Road,
          Tirupati, Andhra Pradesh - 517501
        </p>

        <p>
          <strong>📞 Phone:</strong> +91 90000 12345
        </p>

        <p>
          <strong>📧 Email:</strong> contact@smilecaretirupati.com
        </p>

        <p>
          <strong>🕒 Working Hours:</strong> Monday - Saturday, 9:00 AM - 8:00 PM
        </p>

        <p>
          <strong>🌐 Website:</strong> www.smilecaretirupati.com
        </p>
      </div>
    </main>
  );
}