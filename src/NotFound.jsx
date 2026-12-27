import { Link } from "react-router";

export default function NotFound({ missingId }) {
  return (
    <>
      <small>404</small>
      <h1>{missingId ? "Планеты нет в атласе" : "Страница не найдена"}</h1>
      <aside>{missingId
        ? `Маршрут planets/:id подошёл, но в данных нет id = ${missingId}`
        : "Сработал маршрут * → <NotFound />"}</aside>
      <Link to="/">← Весь атлас</Link>
    </>
  );
}
