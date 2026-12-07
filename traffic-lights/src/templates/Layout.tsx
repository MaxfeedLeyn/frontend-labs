import { Outlet } from "react-router";
import Header from "../components/Header/Header";

function Layout() {
  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <Header />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
