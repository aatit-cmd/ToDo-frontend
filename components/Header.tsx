
"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [search, setSearch] = useState("");

  const [formattedDate, setFormattedDate] = useState("");

useEffect(() => {
  const today = new Date();

  setFormattedDate(
    today.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })
  );
}, []);

  return (
    <header className="flex flex-col gap-5 border-b border-gray-200 bg-white px-8 py-5 md:flex-row md:items-center md:justify-between">

      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Good morning!
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Heres whats happening with your tasks today.
        </p>

        <p className="mt-2 text-xs text-gray-400">
          {formattedDate}
        </p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 outline-none placeholder:text-gray-400 focus:border-blue-500 md:w-56"
        />

        {/* Notification */}
        <button
          aria-label="Notifications"
          className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
        >
          🔔
        </button>

        {/* Profile */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-600">
          A
        </div>

      </div>

    </header>
  );
}
