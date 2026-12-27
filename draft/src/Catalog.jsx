import { planets } from "../../src/planets";

const filters = [
  { value: "all", label: "Все" },
  { value: "rock", label: "Каменистые" },
  { value: "gas", label: "Газовые гиганты" },
];

export default function Catalog() {
  // Шаг 6. Прочитай фильтр из адреса и подключи кнопки.
  const type = "all";
  const visible = planets;

  return (
    <>
      <small>React Router / Черновик</small>
      <h1>Атлас планет</h1>
      <div className="filters">
        {filters.map(({ value, label }) => (
          <button key={value} aria-pressed={type === value} disabled>
            {label}
          </button>
        ))}
      </div>
      {/* Шаг 5. Преврати карточки в ссылки на планеты. */}
      <div className="grid">
        {visible.map(planet => (
          <div className="card" key={planet.id}>
            <img src={`/${planet.id}.svg`} alt="" />
            <div><h2>{planet.name}</h2><code>/planets/{planet.id}</code></div>
          </div>
        ))}
      </div>
      {!visible.length && <p>Такого типа нет. Выбери «Все».</p>}
    </>
  );
}
