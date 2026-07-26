import { ShieldCheck, Stethoscope, Smile } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose SmileCare?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <ShieldCheck className="mx-auto text-blue-600 mb-4" size={50} />
            <h3 className="text-2xl font-semibold mb-3">
              Safe & Hygienic Care
            </h3>
            <p>
              We follow strict sterilization protocols to ensure a safe and
              comfortable experience.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Stethoscope className="mx-auto text-blue-600 mb-4" size={50} />
            <h3 className="text-2xl font-semibold mb-3">
              Experienced Dentists
            </h3>
            <p>
              Our skilled dental professionals provide advanced treatments with
              personalized care.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <Smile className="mx-auto text-blue-600 mb-4" size={50} />
            <h3 className="text-2xl font-semibold mb-3">
              Beautiful Smiles
            </h3>
            <p>
              From routine check-ups to cosmetic dentistry, we help you smile
              with confidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}