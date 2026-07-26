export default function GoogleMap() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Visit Our Clinic
        </h2>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps?q=Tirupati&output=embed"
              width="100%"
              height="400"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-blue-700 mb-6">
              SmileCare Dental Clinic
            </h3>

            <div className="space-y-4 text-gray-700">
              <p>
                <strong>📍 Address:</strong><br />
                18-2-245, Air Bypass Road,<br />
                Tirupati, Andhra Pradesh - 517501
              </p>

              <p>
                <strong>📞 Phone:</strong><br />
                +91 90000 12345
              </p>

              <p>
                <strong>📧 Email:</strong><br />
                contact@smilecaretirupati.com
              </p>

              <p>
                <strong>🕒 Timings:</strong><br />
                Monday - Saturday<br />
                9:00 AM - 8:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}