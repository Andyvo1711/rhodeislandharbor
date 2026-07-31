import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-24 text-center">
      <p className="label-caps text-xs text-brick mb-4">404</p>
      <h1 className="font-serif text-4xl text-ink mb-4">Report Not Found</h1>
      <p className="text-ink-soft mb-8">
        The page you are looking for may have been moved, renamed, or does not exist.
      </p>
      <Link
        href="/"
        className="label-caps text-xs text-white bg-brick px-6 py-3 inline-block"
      >
        Return to the Front Page
      </Link>
    </div>
  );
}
