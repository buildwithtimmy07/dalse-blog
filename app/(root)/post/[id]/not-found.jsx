import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-5 text-center gap-4">
      <h1 className="text-4xl font-extrabold">404</h1>
      <p className="text-gray-600">This post could not be found.</p>
      <Link
        href="/"
        className="bg-black text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-primary transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
