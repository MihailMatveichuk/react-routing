import { Link, useSearchParams } from "react-router";
import { planets } from "./planets";

const filters = [
  { value: "all", label: "Все" },
  { value: "rock", label: "Каменистые" },
  { value: "gas", label: "Газовые гиганты" },
];

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const type = params.get("type") ?? "all";
  const visible = planets.filter(p => type === "all" || p.type === type);

  return (
    <>
      <small>React Router / Declarative Mode</small>
      <h1>Атлас планет</h1>
      <p>Выбери тип планеты и открой карточку. Следи за адресом сверху.</p>
      <div className="filters">
        {filters.map(({ value, label }) => (
          <button key={value} aria-pressed={type === value}
            onClick={() => setParams(value === "all" ? {} : { type: value })}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid">
        {visible.map(planet => (
          <Link className="card" key={planet.id} to={`/planets/${planet.id}`}>
            <img src={`${import.meta.env.BASE_URL}${planet.id}.svg`} alt="" />
            <div><h2>{planet.name} ↗</h2><code>/planets/{planet.id}</code></div>
          </Link>
        ))}
      </div>
      {!visible.length && <p>Такого типа нет. Выбери «Все».</p>}
      <aside><code>index → &lt;Catalog /&gt;</code> · type = {type}</aside>
    </>
  );
}
