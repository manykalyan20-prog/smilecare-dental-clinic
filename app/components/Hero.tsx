import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold mb-5">
            🦷 Trusted Dental Care in Tirupati
          </span>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
            Healthy Smiles <br />
            Begin With <span className="text-blue-700">SmileCare</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            SmileCare Dental Clinic offers advanced dental treatments,
            experienced dentists, painless procedures, and modern technology
            to keep your smile healthy and beautiful.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/appointment"              className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-3 rounded-xl font-semibold transition"
            >
              Book Appointment
            </Link>

            <Link
              href="/services"
              className="border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-7 py-3 rounded-xl font-semibold transition"
            >
              Explore Services
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
            <div className="bg-white rounded-xl shadow-lg p-5 text-center">
              <h3 className="text-3xl font-bold text-blue-700">10+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-5 text-center">
              <h3 className="text-3xl font-bold text-blue-700">5000+</h3>
              <p className="text-gray-600">Happy Patients</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-5 text-center">
              <h3 className="text-3xl font-bold text-blue-700">4.9★</h3>
              <p className="text-gray-600">Google Rating</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <Image
            src="/images/hero/hero.jpg"
            alt="SmileCare Dental Clinic"
            width={700}
            height={600}
            priority
            className="w-full h-[550px] object-cover rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}