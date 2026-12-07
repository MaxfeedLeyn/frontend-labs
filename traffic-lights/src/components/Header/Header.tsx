import { startTransition } from "react";
import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../../auth/AuthContext";

const navItems = [
  { to: "/", label: "Головна", end: true },
  { to: "/traffic-light", label: "Світлофор", end: false },
  { to: "/stats", label: "Статистика", end: false },
];

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = [
    ...navItems,
    ...(user ? [{ to: "/f1-traffic-light", label: "Світлофор F1", end: false }] : []),
    user ? { to: "/control", label: "Керування", end: false } : { to: "/login", label: "Вхід", end: false },
  ];

  const handleLogout = () => {
    // Навігація в React Router виконується як transition, тому logout у тому ж transition,
    // інакше RequireAuth встигне перенаправити на /login.
    navigate("/", { replace: true });
    startTransition(logout);
  };

  return (
  <header className="sticky top-0 z-20 border-b border-base-300 bg-base-100/95 shadow-sm backdrop-blur">
    <div className="navbar mx-auto min-h-16 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="flex-1">
        <NavLink to="/" end className="flex items-center gap-3 rounded-lg text-base-content no-underline">
          <span className="text-lg font-bold tracking-tight sm:text-xl">Traffic Lights</span>
        </NavLink>
      </div>
      <nav aria-label="Основна навігація" className="flex items-center gap-1">
        {items.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `btn btn-sm sm:btn-md ${isActive ? "btn-primary" : "btn-ghost"}`
            }
          >
            {label}
          </NavLink>
        ))}
        {user && (
          <>
            <span className="px-2 text-sm font-medium">{user.name}</span>
            <button type="button" className="btn btn-sm sm:btn-md btn-outline" onClick={handleLogout}>Вийти</button>
          </>
        )}
      </nav>
    </div>
  </header>
  );
};

export default Header;
