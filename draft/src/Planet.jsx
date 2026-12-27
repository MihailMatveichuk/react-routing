import { planets } from "../../src/planets";

export default function Planet() {
  // Шаг 5. Замени первую планету на поиск по id из URL.
  const planet = planets[0];

  return (
    <>
      <article>
        <img src={`/${planet.id}.svg`} alt="" />
        <div>
          <h1>{planet.name}</h1>
          <p>{planet.fact}</p>
          <b>Период вращения · {planet.day}</b>
        </div>
      </article>
    </>
  );
}
