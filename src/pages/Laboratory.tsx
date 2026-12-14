import type { Laboratory as Lab } from "../core/types";
import { useSettings } from "../core/settings";
import { t } from "../locales";
import { Icon } from "../components/Icon";
export function Laboratory({ lab }: { lab: Lab }) {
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
