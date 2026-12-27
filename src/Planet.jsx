import { Link, useParams } from "react-router";
import { planets } from "./planets";
import NotFound from "./NotFound";

export default function Planet() {
  const { id } = useParams();
  const planet = planets.find(item => item.id === id);

  if (!planet) return <NotFound missingId={id} />;

  return (
    <>
      <Link to="/">← Весь атлас</Link>
      <article>
        <img src={`${import.meta.env.BASE_URL}${id}.svg`} alt="" />
        <div>
          <small>Планета / {id}</small>
          <h1>{planet.name}</h1>
          <p>{planet.fact}</p>
          <b>Период вращения · {planet.day}</b>
        </div>
      </article>
      <aside><code>planets/:id → &lt;Planet /&gt;</code> · id = {id}</aside>
      <p>Нажми «Назад» в браузере, чтобы вернуть предыдущий фильтр.</p>
    </>
  );
}
