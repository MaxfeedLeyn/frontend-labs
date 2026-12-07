import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../../auth/AuthContext";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? "/control";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (login(username, password)) {
      navigate(from, { replace: true });
    } else {
      setError("Невірний логін або пароль.");
    }
  };

  return (
    <section className="mx-auto max-w-sm space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Вхід</h1>
      <form onSubmit={handleSubmit} className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-3 p-5">
          <label className="form-control">
            <span className="mb-1 block text-sm font-medium">Логін</span>
            <input
              className="input input-bordered w-full"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label className="form-control">
            <span className="mb-1 block text-sm font-medium">Пароль</span>
            <input
              className="input input-bordered w-full"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          <button type="submit" className="btn btn-primary">Увійти</button>
          <p className="text-xs text-base-content/60">Навчальний користувач: student / traffic</p>
        </div>
      </form>
    </section>
  );
}

export default LoginPage;
