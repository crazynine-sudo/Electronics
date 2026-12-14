import { useSettings } from "../core/settings";
import { t } from "../locales";
export function Settings() {
  const { compact, setCompact } = useSettings();
  return (
    <>
      <h1>{t.settings}</h1>
      <p>{t.local}</p>
      <h2>{t.accessibility}</h2>
      <div className="setting">
        <label htmlFor="compact">
          <b>{t.compact}</b>
          <p>{t.compactHelp}</p>
        </label>
        <input
          id="compact"
          type="checkbox"
          checked={compact}
          onChange={(e) => setCompact(e.target.checked)}
        />
      </div>
      <div className="setting">
        <b>{t.language}</b>
        {t.english}
      </div>
    </>
  );
}
