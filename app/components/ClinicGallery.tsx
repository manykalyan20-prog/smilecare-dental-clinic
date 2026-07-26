import Image from "next/image";

const gallery = [
  "/images/clinic/clinic1.jpg",
  "/images/clinic/clinic2.jpg",
  "/images/clinic/clinic3.jpg",
  "/images/clinic/clinic4.jpg",
];

export default function ClinicGallery() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Our Modern Dental Clinic
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore our modern facilities designed to provide a comfortable,
            safe, and advanced dental treatment experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {gallery.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-3xl shadow-xl bg-white"
            >
              <div className="relative h-72">
                <Image
                  src={image}
                  alt={`Clinic ${index + 1}`}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}