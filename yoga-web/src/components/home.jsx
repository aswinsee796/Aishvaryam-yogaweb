import React from "react";
import yogaVideo from "../assets/yoga_stock.mp4";

export default function Home() {
  return (
    <section className="relative w-[100vw] h-screen overflow-hidden left-1/2 -translate-x-1/2">

      <video
        src={yogaVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover video-zoom"
      />

      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-semibold max-w-4xl">
          Practice with the  most trusted teacher
        </h1>

        <p className="text-white/80 mt-4 text-lg max-w-2xl">
          For over 10 years, Aishvaryam Yoga has guided People to move, breathe, and grow.
        </p>

        <button className="mt-6 px-8 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition">
          Try it now
        </button>
      </div>

    </section>
  );
}
