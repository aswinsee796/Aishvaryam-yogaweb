import React from "react";
import { Mail, Phone, MapPin } from "lucide-react"; // optional icons (npm i lucide-react)

export default function Contact() {
  return (
    <section className="relative bg-gradient-to-br from-[#f9f7f4] to-[#eef2f3] py-24">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT SIDE - CONTACT INFO */}
        <div>
          <h2
            className="text-4xl md:text-6xl font-semibold tracking-tight text-gray-900 mb-6"
            style={{ fontFamily: "Playfair Display" }}
          >
            Let’s Connect
          </h2>

          <p className="text-gray-600 text-lg mb-12 max-w-lg">
            Have questions about yoga classes, schedules, or memberships?  
            We’d love to hear from you.
          </p>

          <div className="space-y-8 text-lg">

            <div className="flex items-center gap-4">
              <Mail className="text-gray-700" size={22} />
              <p className="text-gray-700">aishvaryamyoga@gmail.com</p>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-gray-700" size={22} />
              <p className="text-gray-700">+91 7010866027</p>
            </div>

            <div className="flex items-center gap-4">
              <MapPin className="text-gray-700" size={22} />
              <p className="text-gray-700">Coimbatore, Tamil Nadu, India</p>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - GLASS CONTACT FORM */}
        <div className="backdrop-blur-xl bg-white/70 border border-white/40 p-10 rounded-3xl shadow-2xl">

          <form className="space-y-6">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none bg-white/80"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none bg-white/80"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone
              </label>
              <input
                type="tel"
                className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none bg-white/80"
                placeholder="+91 XXXXX XXXXX"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                rows="5"
                className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-black outline-none bg-white/80"
                placeholder="Tell us about your yoga goals..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-full text-lg font-medium hover:bg-gray-900 transition-all duration-300"
            >
              Send Message →
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}
