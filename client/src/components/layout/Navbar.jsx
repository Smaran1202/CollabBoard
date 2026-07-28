import { Link } from "react-router-dom";

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link className="text-base font-semibold text-slate-950" to="/">
          CollabBoard
        </Link>
      </nav>
    </header>
  );
}
