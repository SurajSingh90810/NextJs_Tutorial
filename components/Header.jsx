import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="rounded-md px-4 py-2 text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="rounded-md px-4 py-2 text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
          >
            About
          </Link>

          <Link
            href="/services"
            className="rounded-md px-4 py-2 text-gray-700 transition hover:bg-gray-100 hover:text-blue-600"
          >
            Services
          </Link>
        </div>
      </nav>
    </header>
  );
}
