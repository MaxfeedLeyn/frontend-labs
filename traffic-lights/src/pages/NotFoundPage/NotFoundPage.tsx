import { Link } from "react-router";

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center text-center">
      <span className="text-7xl font-black tracking-tighter text-primary">404</span>
      <h1 className="mt-3 text-2xl font-bold">Сторінку не знайдено</h1>
      <p className="mt-2 text-base-content/65">Схоже, такої адреси не існує. Поверніться на головну сторінку.</p>
      <Link to="/" className="btn btn-primary mt-6">На головну</Link>
    </section>
  );
}

export default NotFoundPage;
