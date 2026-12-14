import { useState } from "react";
import { labs } from "../core/catalog";
import { t } from "../locales";
import { Icon } from "../components/Icon";
export function Overview() {
  const [query, setQuery] = useState("");
  const visible = labs.filter((lab) =>
    Object.values(t.catalog[lab.text])
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="dash" />
            {t.overview}
          </div>
          <h1>{t.title}</h1>
          <p>{t.introduction}</p>
          <div className="metrics">
            <span>
              <Icon name="layers" />
              {labs.length} {t.labs.toLowerCase()}
            </span>
            <span>
              <Icon name="book" />
              {labs.reduce((n, l) => n + l.experiments.length, 0)} {t.count}
            </span>
          </div>
        </div>
        <figure>
          <img src="art/package.png" alt="" />
          <figcaption>DIP–20 / {t.package}</figcaption>
        </figure>
      </section>
      <section>
        <div className="section-title">
          <h2>{t.collection}</h2>
          <label className="search">
            <Icon name="search" />
            <input
              aria-label={t.search}
              placeholder={t.search}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="cards">
          {visible.map((lab) => (
            <a
              className={"card c" + lab.id}
              key={lab.id}
              href={"#/labs/" + lab.slug}
            >
              <div className="plate">
                <span>LAB {lab.id}</span>
                <img alt="" src={lab.art} />
              </div>
              <div className="card-copy">
                <h3>{t.catalog[lab.text].name}</h3>
                <p>{t.catalog[lab.text].description}</p>
                <div className="card-foot">
                  <span>
                    <Icon name="book" size={15} />
                    {lab.experiments.length} {t.count}
                  </span>
                  <Icon name="arrow" />
                </div>
              </div>
            </a>
          ))}
        </div>
        {visible.length === 0 && (
          <p role="status">
            {t.empty}. <button onClick={() => setQuery("")}>{t.clear}</button>
          </p>
        )}
      </section>
    </>
  );
}
