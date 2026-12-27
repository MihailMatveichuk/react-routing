import { NavLink, Outlet, useLocation } from "react-router";

export default function Layout() {
  const { pathname, search } = useLocation();

  return (
    <>
      <header>
        <strong><i /> Орбита</strong>
        <nav>
          <NavLink to="/" end>Атлас</NavLink>
          <NavLink to="/practice">Практика</NavLink>
        </nav>
      </header>
      <main>
        <div className="address" aria-live="polite">
          <b>URL</b><code>{pathname}{search}</code>
        </div>
        <Outlet />
      </main>
    </>
  );
}
