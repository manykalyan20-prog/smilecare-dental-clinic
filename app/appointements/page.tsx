import AppointmentForm from "../components/AppointmentForm";

export default function AppointmentPage() {
  return (
    <main className="pt-20 bg-gray-50 min-h-screen">
      <section className="bg-blue-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            Book an Appointment
          </h1>

          <p className="mt-4 text-lg">
            Schedule your visit with SmileCare Dental Clinic.
          </p>
        </div>
      </section>

      <AppointmentForm />
    </main>
  );
}