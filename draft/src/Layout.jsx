// Шаг 3. Замени текст меню на NavLink, добавь Outlet.
// Шаг 4. Покажи текущий адрес с помощью useLocation.
export default function Layout() {
  return (
    <>
      <header>
        <strong><i /> Орбита</strong>
        <nav>Атлас / Практика</nav>
      </header>
      <main>
        <div className="address">
          <b>URL</b><code>Здесь появится адрес</code>
        </div>
        {/* Здесь появится дочерняя страница */}
      </main>
    </>
  );
}
