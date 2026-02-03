import React from "react";

export default function Price() {
  return (
    <section className="bg-[#f7f7f7] py-28 text-black">
      <div className="max-w-7xl mx-auto px-4">

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 justify-center">

          {/* CARD 1 — ONLINE GENTLE YOGA */}
          <div className="bg-white/70 backdrop-blur-xl border border-black/10 rounded-2xl p-12 shadow-2xl min-h-[650px] flex flex-col">

            <h2 className="text-2xl font-bold mb-2">
               Online Yoga classes
            </h2>

            <p className="text-gray-600 text-sm mb-10">
              Calm, guided yoga sessions via Google Meet
            </p>

            <div className="mb-8">
              <h3 className="text-6xl font-extrabold">₹899</h3>
              <p className="text-gray-500 text-sm mt-2">per month</p>
            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
              Join Online Session
            </button>

            <div className="border-t border-black/10 my-10"></div>

            <ul className="space-y-5 text-gray-700 text-sm leading-relaxed font-medium">
              <li>Live yoga sessions via Google Meet</li>
              <li>Gentle asanas for all age groups</li>
              <li>Breathing & relaxation practices</li>
              <li>Beginner-friendly pace</li>
              <li>Group interaction & guidance</li>
              <li>Session recordings (if available)</li>
            </ul>

          </div>

          {/* CARD 2 — FACE TO FACE PERSONAL TRAINING */}
          <div className="bg-white/70 backdrop-blur-xl border border-black/10 rounded-2xl p-12 shadow-2xl min-h-[650px] flex flex-col">

            <h2 className="text-2xl font-bold mb-2">
              Personal Face-to-Face Training
            </h2>

            <p className="text-gray-600 text-sm mb-10">
              One-on-one personalized yoga therapy
            </p>

            <div className="mb-8">
              <h3 className="text-6xl font-extrabold">₹3999</h3>
              <p className="text-gray-500 text-sm mt-2">per month</p>
            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition">
              Book Personal Training
            </button>

            <div className="border-t border-black/10 my-10"></div>

            <ul className="space-y-5 text-gray-700 text-sm leading-relaxed font-medium">
              <li>Face-to-face personal yoga training</li>
              <li>Detailed disease & body assessment</li>
              <li>Customized asanas for your condition</li>
              <li>Advanced pranayama & mudras</li>
              <li>Lifestyle & diet guidance</li>
              <li>Continuous follow-up & correction</li>
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
}
