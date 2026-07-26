export default function AppointmentForm() {
  return (
    <section id="appointment" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-blue-50 rounded-2xl shadow-xl p-8">
          <h2 className="text-4xl font-bold text-center text-blue-700 mb-3">
            Book an Appointment
          </h2>

          <p className="text-center text-gray-600 mb-8">
            Schedule your dental consultation with our experienced team.
          </p>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <select className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Select a Service</option>
              <option>Dental Implants</option>
              <option>Root Canal Treatment</option>
              <option>Teeth Whitening</option>
              <option>Braces & Orthodontics</option>
              <option>General Dental Check-up</option>
            </select>

            <input
              type="date"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="time"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              rows={4}
              placeholder="Message"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Book Appointment
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}