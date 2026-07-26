export default function Statistics() {
  const stats = [
    {
      number: "5000+",
      title: "Happy Patients",
      icon: "😊",
    },
    {
      number: "10+",
      title: "Years Experience",
      icon: "🦷",
    },
    {
      number: "4.9★",
      title: "Patient Rating",
      icon: "⭐",
    },
    {
      number: "15+",
      title: "Dental Services",
      icon: "🏆",
    },
  ];

  return (
    <section className="py-20 bg-blue-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 text-center shadow-xl hover:scale-105 transition duration-300"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>

              <h3 className="text-4xl font-extrabold text-blue-700">
                {stat.number}
              </h3>

              <p className="mt-3 text-gray-600 font-medium">
                {stat.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}