import { NavLink, Outlet } from 'react-router-dom';

const navLinkClass = ({ isActive }) =>
  [
    'rounded-md px-3 py-2 text-sm font-semibold transition',
    isActive ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-white hover:text-slate-950'
  ].join(' ');

export default function AppLayout() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#d9e8ff_0,#f6f7fb_32rem)] px-4 py-6 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Smart Calculator</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Calculadora inteligente</h1>
          </div>

          <nav className="flex w-full gap-2 rounded-lg bg-white/75 p-1 shadow-sm ring-1 ring-slate-200 sm:w-auto">
            <NavLink to="/" className={navLinkClass} end>
              Calcular
            </NavLink>
            <NavLink to="/history" className={navLinkClass}>
              Historial
            </NavLink>
          </nav>
        </header>

        <Outlet />
      </div>
    </main>
  );
}
