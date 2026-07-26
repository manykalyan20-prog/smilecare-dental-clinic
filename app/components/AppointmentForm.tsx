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
    <section id="appointment" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-blue-50 rounded-2xl shadow-xl p-8">
          <h2 className="text-4xl font-bold text-center text-blue-700 mb-3">
            Book an Appointment
          </h2>

          <p className="text-center text-gray-600 mb-8">
            Schedule your dental consultation with our experienced team.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            

  <input
    type="text"
    name="fullName"
    placeholder="Full Name"
    value={formData.fullName}
    onChange={handleChange}
    required
    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <input
    type="email"
    name="email"
    placeholder="Email Address"
    value={formData.email}
    onChange={handleChange}
    required
    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <input
    type="tel"
    name="phone"
    placeholder="Phone Number"
    value={formData.phone}
    onChange={handleChange}
    required
    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <select
    name="service"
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

  <input
    type="date"
    name="appointmentDate"
    value={formData.appointmentDate}
    onChange={handleChange}
    required
    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <input
    type="time"
    name="appointmentTime"
    value={formData.appointmentTime}
    onChange={handleChange}
    required
    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />

  <textarea
    rows={4}
    name="message"
    placeholder="Message"
    value={formData.message}
    onChange={handleChange}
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
         