import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-10 text-center">
      <h1 className="text-4xl font-bold text-green-800">Page Not Found</h1>
      <p className="mt-3 text-gray-700">
        Sorry, the page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded bg-green-800 px-4 py-2 font-semibold text-white"
      >
        Go to Home Page
      </Link>
    </section>
  );
}