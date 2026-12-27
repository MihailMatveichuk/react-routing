export default function NotFound({ missingId }) {
  // Шаг 8. Добавь ссылку для возврата к атласу.
  return (
    <>
      <small>404</small>
      <h1>{missingId ? "Планеты нет в атласе" : "Страница не найдена"}</h1>
    </>
  );
}
