import { Star } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Srinivas Reddy",
      review:
        "Excellent treatment and friendly doctors. The entire experience was smooth and comfortable.",
    },
    {
      name: "Lakshmi Devi",
      review:
        "The clinic is very clean and well maintained. The staff explained every step of my treatment clearly.",
    },
    {
      name: "Venkatesh Naidu",
      review:
        "I am very happy with my teeth whitening treatment. Professional service and great care.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          What Our Patients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 italic">
                "{item.review}"
              </p>

              <h3 className="mt-6 text-lg font-bold">
                {item.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}