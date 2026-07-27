"use client";

import { useState } from "react";
import { jsPDF } from "jspdf";

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    appointmentDate: "",
    appointmentTime: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const pdf = new jsPDF();

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(22);
    pdf.text("SmileCare Dental Clinic", 20, 20);

    pdf.setFontSize(16);
    pdf.text("Appointment Confirmation", 20, 35);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(12);

    pdf.text(`Name: ${formData.fullName}`, 20, 55);
    pdf.text(`Email: ${formData.email}`, 20, 65);
    pdf.text(`Phone: ${formData.phone}`, 20, 75);
    pdf.text(`Service: ${formData.service}`, 20, 85);
    pdf.text(`Date: ${formData.appointmentDate}`, 20, 95);
    pdf.text(`Time: ${formData.appointmentTime}`, 20, 105);
    pdf.text(`Message: ${formData.message}`, 20, 115);

    pdf.save(`Appointment-${formData.fullName}.pdf`);

    alert("Appointment booked successfully!");

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      service: "",
      appointmentDate: "",
      appointmentTime: "",
      message: "",
    });
  };

  return (
    <section
      id="appointment"
      className="py-20 bg-white"
      aria-labelledby="appointment-heading"
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-blue-50 rounded-2xl shadow-xl p-8">
          <h2
            id="appointment-heading"
            className="text-4xl font-bold text-center text-blue-700 mb-3"
          >
            Book an Appointment
          </h2>

          <p className="text-center text-gray-600 mb-8">
            Schedule your dental consultation with our experienced team.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            aria-labelledby="appointment-heading"
          >
            <div>
              <label htmlFor="fullName" className="sr-only">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                aria-label="Full Name"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="sr-only">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                aria-label="Email Address"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="phone" className="sr-only">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                aria-label="Phone Number"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="service" className="sr-only">
                Select Service
              </label>
              <select
                id="service"
                name="service"
                aria-label="Select Service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select a Service</option>
                <option>Dental Implants</option>
                <option>Root Canal Treatment</option>
                <option>Teeth Whitening</option>
                <option>Braces & Orthodontics</option>
                <option>General Dental Check-up</option>
              </select>
            </div>

            <div>
              <label htmlFor="appointmentDate" className="sr-only">
                Appointment Date
              </label>
              <input
                id="appointmentDate"
                type="date"
                name="appointmentDate"
                aria-label="Appointment Date"
                value={formData.appointmentDate}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="appointmentTime" className="sr-only">
                Appointment Time
              </label>
              <input
                id="appointmentTime"
                type="time"
                name="appointmentTime"
                aria-label="Appointment Time"
                value={formData.appointmentTime}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                aria-label="Message"
                rows={4}
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              aria-label="Book Appointment"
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