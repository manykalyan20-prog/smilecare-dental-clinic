import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready for a Healthy & Beautiful Smile?
        </h2>

        <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-8">
          Visit SmileCare Dental Clinic in Tirupati for advanced dental care,
          experienced dentists, and personalized treatment for your entire
          family.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/#appointment"
            scroll={true}
            className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Book Appointment
          </Link>

          <Link
            href="/services"
            className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}