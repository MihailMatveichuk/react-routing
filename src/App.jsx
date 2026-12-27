import { Routes, Route } from "react-router";
import Layout from "./Layout";
import Catalog from "./Catalog";
import Planet from "./Planet";
import Practice from "./Practice";
import NotFound from "./NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="planets/:id" element={<Planet />} />
        <Route path="practice" element={<Practice />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
