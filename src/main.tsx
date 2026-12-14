import { StrictMode, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { useRoute } from "./core/navigation";
import { Layout } from "./components/Layout";
import { Overview } from "./pages/Overview";
import { Laboratory } from "./pages/Laboratory";
import { Settings } from "./pages/Settings";
import { t } from "./locales";
import "./style.css";
function App() {
  const route = useRoute();
  const title =
    route.kind === "lab"
      ? t.catalog[route.lab.text].name
      : route.kind === "overview"
        ? t.dashboard
        : route.kind === "settings"
          ? t.settings
          : t.unavailable;
  const last = useRef(title);
  useEffect(() => {
    document.title = title + " · ElectroLab 3D";
    if (last.current !== title) {
      document.getElementById("content")?.focus();
      window.scrollTo(0, 0);
    }
    last.current = title;
  }, [title]);
  return (
    <Layout
      active={route.kind === "lab" ? route.lab.slug : route.kind}
      title={title}
    >
      {route.kind === "lab" ? (
        <Laboratory key={route.lab.id} lab={route.lab} />
      ) : route.kind === "overview" ? (
        <Overview />
      ) : route.kind === "settings" ? (
        <Settings />
      ) : (
        <>
          <h1>{title}</h1>
          <a href="#/">{t.home}</a>
        </>
      )}
    </Layout>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
