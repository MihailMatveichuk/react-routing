import { Link, useNavigate } from "react-router";
import { planets } from "./planets";

export default function Practice() {
  const navigate = useNavigate();

  function explore() {
    const index = Math.floor(Math.random() * planets.length);
    navigate(`/planets/${planets[index].id}`);
  }

  return (
    <>
      <small>practice → &lt;Practice /&gt;</small>
      <h1>Проверь прогноз</h1>
      <p>Сначала назови компонент и параметры, потом открой ссылку. Возвращайся кнопкой браузера.</p>
      <aside>01 · Сколько карточек останется? <Link to="/?type=gas">/?type=gas</Link></aside>
      <aside>02 · Какое значение получит id? <Link to="/planets/mars">/planets/mars</Link></aside>
      <aside>03 · Почему ошибки разные? <Link to="/planets/pluto">/planets/pluto</Link> и <Link to="/pluto">/pluto</Link></aside>
      <p>04 · Какой адрес откроется, если цель выбирает программа?</p>
      <button onClick={explore}>Случайная планета ↗</button>
    </>
  );
}
