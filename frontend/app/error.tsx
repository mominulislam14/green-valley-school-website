"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <section className="py-10 text-center">
      <h1 className="text-4xl font-bold text-green-800">
        Something Went Wrong
      </h1>
      <p className="mt-3 text-gray-700">
        Sorry, an unexpected problem happened. Please try again.
      </p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded bg-green-800 px-4 py-2 font-semibold text-white"
      >
        Try Again
      </button>
    </section>
  );
}