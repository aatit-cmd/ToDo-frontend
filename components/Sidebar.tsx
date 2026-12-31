import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white p-6">

      {/* Logo */}
      <div className="mb-10 flex items-center gap-2">
        <div className="rounded-lg bg-blue-600 p-2 text-white">
          ✓
        </div>

        <h1 className="text-xl font-bold text-gray-900">
          TaskFlow
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">

        <Link
          href="/"
          className="rounded-lg bg-blue-50 px-4 py-3 font-medium text-blue-600"
        >
          Dashboard
        </Link>

        <Link
          href="/"
          className="rounded-lg px-4 py-3 text-gray-600 hover:bg-gray-100"
        >
          My Tasks
        </Link>

        <Link
          href="/"
          className="rounded-lg px-4 py-3 text-gray-600 hover:bg-gray-100"
        >
          Completed
        </Link>

      </nav>

      {/* Bottom section */}
      <div className="mt-auto border-t border-gray-200 pt-5">
        <p className="text-sm text-gray-500">
          Stay organized. Stay productive.
        </p>
      </div>

    </aside>
  );
}
