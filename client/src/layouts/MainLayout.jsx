import { Outlet } from "react-router-dom";

import { Footer } from "../components/layout/Footer.jsx";
import { Navbar } from "../components/layout/Navbar.jsx";

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="flex flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
