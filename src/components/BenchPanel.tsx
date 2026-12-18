import { useState } from "react";
import { benchObjects } from "../bench/objects";
import { useBench } from "../bench/store";
import { t } from "../locales";

const STEP = 0.05;
const directions = [
  ["left", -STEP, 0],
  ["right", STEP, 0],
  ["back", 0, -STEP],
  ["front", 0, STEP],
] as const;

/** Keyboard and screen-reader route to everything selectable in the 3D view. */
export function BenchPanel() {
  const { selected, positions, select, move, resetLayout } = useBench();
  const [blocked, setBlocked] = useState(false);
  const text = t.bench;
  const object = benchObjects.find((item) => item.id === selected?.object);
  return (
    <section className="bench-panel" aria-labelledby="bench-objects">
      <h3 id="bench-objects">{text.objectsTitle}</h3>
      <p>{text.placeholderNote}</p>
      <ul>
        {benchObjects.map((item) => (
          <li key={item.id}>
            <button
              className="toggle"
              aria-pressed={selected?.object === item.id}
              onClick={() => {
                setBlocked(false);
                select({ object: item.id });
              }}
            >
              {text.objects[item.id]}
            </button>
          </li>
        ))}
      </ul>
      {object ? (
        <div role="group" aria-label={text.objects[object.id]}>
          <h4>{text.terminalsTitle}</h4>
          {object.terminals.length ? (
            <div className="chips">
              {object.terminals.map((terminal) => (
                <button
                  key={terminal.id}
                  className="toggle"
                  aria-pressed={selected?.terminal === terminal.id}
                  onClick={() =>
                    select({ object: object.id, terminal: terminal.id })
                  }
                >
                  {text.terminals[terminal.id]}
                </button>
              ))}
            </div>
          ) : (
            <p>{text.noTerminals}</p>
          )}
          <h4>{text.moveTitle}</h4>
          <div className="chips">
            {directions.map(([name, dx, dz]) => (
              <button
                key={name}
                className="toggle"
                onClick={() => {
                  const at = positions[object.id];
                  setBlocked(
                    !move(object.id, { x: at.x + dx, z: at.z + dz }),
                  );
                }}
              >
                {text.move[name]}
              </button>
            ))}
          </div>
          <p className="position">
            {text.position}: x {positions[object.id].x.toFixed(2)} m, z{" "}
            {positions[object.id].z.toFixed(2)} m
          </p>
          <p role="status">{blocked ? text.blocked : ""}</p>
          <button className="toggle" onClick={() => select(null)}>
            {text.clear}
          </button>
        </div>
      ) : (
        <p>{text.nothingSelected}</p>
      )}
      <button
        className="toggle"
        onClick={() => {
          setBlocked(false);
          resetLayout();
        }}
      >
        {text.resetLayout}
      </button>
    </section>
  );
}
