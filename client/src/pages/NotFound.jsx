import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-6xl items-center px-6 py-16">
      <div>
        <p className="text-sm font-semibold text-slate-500">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-950">Page not found</h1>
        <p className="mt-3 max-w-lg text-slate-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          className="mt-6 inline-flex h-10 items-center rounded-md bg-slate-950 px-4 text-sm font-medium text-white"
          to="/"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
