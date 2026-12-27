# Собираем «Орбиту» вместе с группой

[Полная лекция](../README.md) · [Готовая версия](../src) · [Демо](https://mihailmatveichuk.github.io/react-routing/)

## Перед началом

Из корня репозитория один раз выполни `npm ci`, затем запусти `npm run draft`. Открой [черновик](http://localhost:5174/). Для сравнения во втором терминале из корня запусти `npm run dev` и открой [готовый атлас](http://localhost:5173/).

Все пути ниже указаны относительно [draft/src](./src). Стили, данные и иллюстрации заготовка берёт из общего проекта. Для работы нужна вся папка репозитория. В начале видны четыре статичные карточки, кнопки фильтра отключены. Это исходная точка опыта.

**Вопрос группе.** Как отправить другу ссылку на Марс, если у карточки ещё нет адреса?

## Шаг 1. Дай приложению доступ к адресу

В [main.jsx](./src/main.jsx) добавь импорт `BrowserRouter` и оберни в него `App`. Полный файл должен выглядеть так

```jsx
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import "../../src/style.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

**Проверь.** Остались те же четыре карточки. BrowserRouter следит за историей браузера. Правила выбора страницы ещё предстоит написать.

## Шаг 2. Создай две страницы и переходы

Замени [App.jsx](./src/App.jsx) целиком.

```jsx
import { Link, Routes, Route } from "react-router";
import Catalog from "./Catalog";
import Practice from "./Practice";

export default function App() {
  return (
    <main>
      <nav>
        <Link to="/">Атлас</Link>
        <Link to="/practice">Практика</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/practice" element={<Practice />} />
      </Routes>
    </main>
  );
}
```

**Проговори.** Каждый `Route` задаёт правило «путь и компонент». `Routes` сопоставляет текущий путь с этими правилами. `Link` даёт пользователю способ перейти по адресу.

**Проверь.** Нажми «Практика», затем «Назад» в браузере. Временно измени только `to="/practice"` на `to="/quiz"`. По клику меню останется, но подходящей страницы не будет. Верни ссылку и открой главную.

## Шаг 3. Оставь меню на месте

Замени [Layout.jsx](./src/Layout.jsx) этим кодом. В общей шапке `NavLink` получает класс `active`, когда ссылка активна. Под шапкой оставь место для дочерней страницы.

```jsx
import { NavLink, Outlet } from "react-router";

export default function Layout() {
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
        <div className="address">
          <b>URL</b><code>Здесь появится адрес</code>
        </div>
        <Outlet />
      </main>
    </>
  );
}
```

Теперь замени App.jsx. В дальнейшем будем только добавлять дочерние маршруты внутрь родительского `Route`.

```jsx
import { Routes, Route } from "react-router";
import Layout from "./Layout";
import Catalog from "./Catalog";
import Practice from "./Practice";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="practice" element={<Practice />} />
      </Route>
    </Routes>
  );
}
```

**Проверь.** На главной индексный маршрут выводит Catalog. На /practice в том же месте появляется Practice. Убери `<Outlet />` и перейди по ссылке. Подсветка меню работает, но страница исчезла. Верни Outlet. Он показывает дочерний компонент именно в той точке макета, где ты его поставил.

## Шаг 4. Покажи адрес над страницей

В Layout.jsx допиши `useLocation` в импорт из `react-router`. Перед `return` внутри Layout добавь

```jsx
const { pathname, search } = useLocation();
```

Замени `<code>Здесь появится адрес</code>` на

```jsx
<code>{pathname}{search}</code>
```

**Проверь.** Открой [практику с параметром](http://localhost:5174/practice?test=1). Попроси группу разделить адрес на `pathname` и `search`. Страница остаётся той же, а после пути видно `?test=1`.

## Шаг 5. Открой карточку по id

В App.jsx добавь импорт `import Planet from "./Planet";` и ещё один дочерний маршрут рядом с practice.

```jsx
<Route path="planets/:id" element={<Planet />} />
```

В [Catalog.jsx](./src/Catalog.jsx) импортируй `Link` из `react-router`. Замени весь блок `<div className="grid">` с карточками.

```jsx
<div className="grid">
  {visible.map(planet => (
    <Link className="card" key={planet.id} to={`/planets/${planet.id}`}>
      <img src={`/${planet.id}.svg`} alt="" />
      <div><h2>{planet.name} ↗</h2><code>/planets/{planet.id}</code></div>
    </Link>
  ))}
</div>
```

**Сначала покажи ошибку.** Нажми Сатурн. В адресе уже `saturn`, но на экране Марс. Открой [Planet.jsx](./src/Planet.jsx) и найди `planets[0]`. Импортируй `Link` и `useParams` из `react-router`. Вместо строки с `planets[0]` напиши

```jsx
const { id } = useParams();
const planet = planets.find(item => item.id === id);
if (!planet) return <p>Планета не найдена</p>;
```

Внутри фрагмента над `<article>` добавь `<Link to="/">← Весь атлас</Link>`.

**Проверь.** Теперь Сатурн открывается по правильному адресу. Открой вторую планету в новой вкладке. Для неё React Router выберет тот же компонент и передаст другой параметр.

## Шаг 6. Сохрани фильтр в URL

В Catalog.jsx добавь `useSearchParams` в импорт рядом с Link. Замени объявления `type` и `visible`.

```jsx
const [params, setParams] = useSearchParams();
const type = params.get("type") ?? "all";
const visible = planets.filter(p => type === "all" || p.type === type);
```

Внутри `filters.map` замени отключённую кнопку целиком.

```jsx
<button
  key={value}
  aria-pressed={type === value}
  onClick={() => setParams(value === "all" ? {} : { type: value })}
>
  {label}
</button>
```

**Проверь.** Выбери «Газовые гиганты» и обнови страницу. Должны остаться две карточки. Открой Сатурн и нажми «Назад». Сравни со ссылкой «Весь атлас». Почему фильтр вернулся только в первом случае?

## Шаг 7. Вычисли адрес в обработчике

Замени [Practice.jsx](./src/Practice.jsx). Вызови хук в компоненте, а полученную функцию используй при нажатии.

```jsx
import { Link, useNavigate } from "react-router";
import { planets } from "../../src/planets";

export default function Practice() {
  const navigate = useNavigate();

  function explore() {
    const index = Math.floor(Math.random() * planets.length);
    navigate(`/planets/${planets[index].id}`);
  }

  return (
    <>
      <h1>Проверь прогноз</h1>
      <aside><Link to="/?type=gas">Какие планеты останутся?</Link></aside>
      <aside><Link to="/planets/mars">Каким будет id Марса?</Link></aside>
      <aside>
        Сравни <Link to="/planets/pluto">/planets/pluto</Link>
        {" и "}<Link to="/pluto">/pluto</Link>
      </aside>
      <button onClick={explore}>Случайная планета ↗</button>
    </>
  );
}
```

**Проверь.** Нажми кнопку и вернись назад. Адрес случайной карточки вычисляется при клике. Для остальных переходов адрес известен заранее, поэтому достаточно Link.

## Шаг 8. Различи две причины ошибки

Сначала сравни обе ссылки на Плутон. В одном случае появится временный текст из Planet, во втором пропадёт даже меню. Почему? Для `/pluto` пока нет подходящей ветки маршрутов.

В App.jsx и Planet.jsx добавь `import NotFound from "./NotFound";`. В App.jsx добавь последнего ребёнка внутри маршрута Layout.

```jsx
<Route path="*" element={<NotFound />} />
```

В Planet.jsx замени временную проверку на

```jsx
if (!planet) return <NotFound missingId={id} />;
```

В [NotFound.jsx](./src/NotFound.jsx) импортируй `Link` из `react-router` и добавь под заголовком `<Link to="/">← Весь атлас</Link>`.

**Проверь.** Для `/planets/pluto` появится «Планеты нет в атласе», для `/pluto` — «Страница не найдена». В обоих случаях меню остаётся на месте.

## После показа

Выполни `npm run build:draft` из корня. Эта команда собирает именно твою версию. Восемь тестов `npm test` относятся к готовому атласу в `src`. Сравни поведение обеих вкладок и предложи ребятам добавить страницу «Об атласе» по заданию из [лекции](../README.md).

Для следующей группы можно сохранить текущую работу в отдельной ветке и взять чистую заготовку из новой копии репозитория.
