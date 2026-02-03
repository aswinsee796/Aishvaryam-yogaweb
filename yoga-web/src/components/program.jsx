import React, { useState } from "react";

export default function Program() {
  const [open, setOpen] = useState(false);

  const handleReminder = () => {
    const title = encodeURIComponent("Aishvaryam Yoga Class");
    const details = encodeURIComponent("Daily Yoga Session 10 AM - 11 AM");
    const startTime = "20260101T043000Z"; 
    const endTime = "20260101T053000Z";

    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${startTime}/${endTime}`;
    window.open(url, "_blank");
  };

  const downloadReminder = () => {
    const icsContent = `
BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:Aishvaryam Yoga Class
DTSTART:20260101T043000Z
DTEND:20260101T053000Z
RRULE:FREQ=DAILY
DESCRIPTION:Daily yoga session at 10 AM
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "yoga-reminder.ics";
    a.click();
  };

  return (
    <section className="bg-[#f7f7f7] py-24 text-black">
      <div className="max-w-6xl mx-auto px-4 space-y-14">

        {/* Title */}
        <h1 className="text-5xl font-semibold text-center tracking-tight">
          Program Details
        </h1>

        {/* Schedule */}
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-black/5">
          <h2 className="text-2xl font-semibold mb-6">Daily Schedule</h2>

          <p className="text-lg">Yoga Class — <span className="font-medium">10:00 AM – 11:00 AM</span></p>
          <p className="text-lg mt-2">Customer Support — <span className="font-medium">9:00 AM – 10:00 PM</span></p>

          <button
            onClick={() => setOpen(true)}
            className="mt-8 px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition"
          >
            Set Reminder
          </button>
        </div>

        {/* What You Learn */}
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-black/5">
          <h2 className="text-2xl font-semibold mb-6">What You Will Learn</h2>
          <ul className="space-y-3 text-lg text-gray-700">
            <li>Yoga Asanas (Beginner to Advanced)</li>
            <li>Pranayama & Mudras</li>
            <li>Yoga Therapy for Diseases</li>
            <li>Flexibility & Weight Management</li>
            <li>Meditation & Mental Wellness</li>
          </ul>
        </div>

        {/* Requirements */}
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-black/5">
          <h2 className="text-2xl font-semibold mb-6">What You Need</h2>
          <ul className="space-y-3 text-lg text-gray-700">
            <li>Yoga Mat</li>
            <li>Comfortable Clothing</li>
            <li>Water Bottle</li>
            <li>Towel</li>
            <li>Quiet Space</li>
          </ul>
        </div>

      </div>

      {/* APPLE STYLE MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-xl border border-black/10">

            <h3 className="text-xl font-semibold mb-3">
              Set Reminder for Yoga Class
            </h3>

            <p className="text-gray-600 text-sm mb-6">
              Daily class at 10:00 AM. Choose how you want to add it to your calendar.
            </p>

            <div className="space-y-3">
              <button
                onClick={handleReminder}
                className="w-full py-3 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition"
              >
                Add to Google Calendar
              </button>

              <button
                onClick={downloadReminder}
                className="w-full py-3 bg-gray-100 text-black rounded-lg text-sm font-medium hover:bg-gray-200 transition"
              >
                Download Calendar File
              </button>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="mt-6 text-sm text-gray-500 hover:text-black"
            >
              Cancel
            </button>

          </div>
        </div>
      )}

    </section>
  );
}
