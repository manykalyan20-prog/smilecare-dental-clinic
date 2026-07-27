import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      className="bg-white shadow-md sticky top-0 z-50"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold text-blue-700"
          aria-label="SmileCare Dental Clinic Home"
        >
          SmileCare Dental Clinic
        </Link>

        <div className="flex items-center gap-6 font-medium">
          <Link href="/" className="hover:text-blue-700">
            Home
          </Link>

          <Link href="/about" className="hover:text-blue-700">
            About
          </Link>

          <Link href="/services" className="hover:text-blue-700">
            Services
          </Link>

          <Link href="/faq" className="hover:text-blue-700">
            FAQ
          </Link>

          <Link href="/contact" className="hover:text-blue-700">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}