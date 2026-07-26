import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Dental Implants",
    image: "/images/services/ser1.jpg",
    description:
      "Replace missing teeth with durable and natural-looking dental implants.",
    link: "/services/dental-implants",
  },
  {
    title: "Root Canal Treatment",
    image: "/images/services/ser2.jpg",
    description:
      "Painless root canal treatment to save infected teeth and relieve pain.",
    link: "/services/root-canal-treatment",
  },
  {
    title: "Teeth Whitening",
    image: "/images/services/ser3.jpg",
    description:
      "Professional teeth whitening for a brighter and healthier smile.",
    link: "/services/teeth-whitening",
  },
  {
    title: "Braces & Orthodontics",
    image: "/images/services/ser4.jpg",
    description:
      "Straighten your teeth with modern braces and orthodontic treatment.",
    link: "/services/braces-orthodontics",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          Our Dental Services
        </h2>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
  SmileCare Dental Clinic offers advanced dental care including dental
  implants, root canal treatment, braces, orthodontics, and teeth
  whitening for patients of all ages.
</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="relative h-60">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>

                <p className="text-gray-600 text-sm mb-4">
                  {service.description}
                </p>

                <Link
                  href={service.link}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}