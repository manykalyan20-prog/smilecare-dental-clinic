import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold text-cyan-400">
            SmileCare Dental Clinic
          </h2>

          <p className="mt-4 text-gray-300 leading-7">
            Providing quality dental care with experienced dentists,
            advanced technology, and personalized treatment for every
            patient in Tirupati.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li><Link href="/" className="hover:text-cyan-400">Home</Link></li>
            <li><Link href="/about" className="hover:text-cyan-400">About</Link></li>
            <li><Link href="/services" className="hover:text-cyan-400">Services</Link></li>
            <li><Link href="/faq" className="hover:text-cyan-400">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-400">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact Information
          </h3>

          <div className="space-y-3 text-gray-300">
            <p>📍 Air Bypass Road, Tirupati - 517501</p>
            <p>📞 +91 90000 12345</p>
            <p>📧 contact@smilecaretirupati.com</p>
            <p>🕒 Mon - Sat | 9:00 AM - 8:00 PM</p>
          </div>
        </div>

      </div>

      <div className="border-t border-slate-700 mt-10 pt-6 text-center text-gray-400">
        © 2026 SmileCare Dental Clinic. All Rights Reserved.
      </div>
    </footer>
  );
}