import { lazy, Suspense, useState } from "react";
import type { Laboratory as Lab } from "../core/types";
import { useSettings } from "../core/settings";
import { t } from "../locales";
import { Icon } from "../components/Icon";
const Viewport = lazy(() => import("../graphics/Viewport"));
export function Laboratory({ lab }: { lab: Lab }) {
  const [open, setOpen] = useState(false);
  const compact = useSettings((s) => s.compact);
  return (
    <article className={"lab c" + lab.id}>
      <div className="lab-head">
        <div>
          <div className="eyebrow">LAB {lab.id}</div>
          <h1>{t.catalog[lab.text].name}</h1>
          <p>{t.catalog[lab.text].description}</p>
        </div>
        <img alt="" src={lab.art} />
      </div>
      <section className="workbench">
        <div className="scene-tools">
          <h2>3D workbench</h2>
          <button aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close viewport" : "Open viewport"}
          </button>
        </div>
        {open && (
          <Suspense fallback={<p>Loading workbench…</p>}>
            <Viewport />
          </Suspense>
        )}
      </section>
      <div className="section-title">
        <h2>{t.plans}</h2>
        <span>
          {lab.experiments.length} {t.count}
        </span>
      </div>
      <p>{t.details}</p>
      <div className={compact ? "compact" : ""}>
        {lab.experiments.map((exp) => (
          <details key={exp.id}>
            <summary>
              <small>{exp.id}</small>
              <b>{t.catalog[exp.text].name}</b>
              <span>
                {t.planned} · {t.stage} 0{exp.stage}
              </span>
              <Icon name="chevron" />
            </summary>
            <p>{t.catalog[exp.text].objective}</p>
          </details>
        ))}
      </div>
    </article>
  );
}
