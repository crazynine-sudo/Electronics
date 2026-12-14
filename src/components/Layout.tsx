import type { ReactNode } from "react";
import { labs } from "../core/catalog";
import { t } from "../locales";
import { Icon } from "./Icon";
function NavItem({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} aria-current={active ? "page" : undefined}>
      {children}
    </a>
  );
}
export function Layout({
  active,
  title,
  children,
}: {
  active: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("content")?.focus();
        }}
      >
        {t.skip}
      </a>
      <aside>
        <a className="brand" href="#/">
          <b className="brand-mark">
            <Icon name="pulse" size={23} />
          </b>
          ElectroLab <em>3D</em>
        </a>
        <nav aria-label={t.workspace}>
          <h2>{t.navigation}</h2>
          <NavItem href="#/" active={active === "overview"}>
            <Icon name="grid" />
            {t.dashboard}
          </NavItem>
          <NavItem href="#/settings" active={active === "settings"}>
            <Icon name="settings" />
            {t.settings}
          </NavItem>
          <h2>{t.labs}</h2>
          {labs.map((lab) => (
            <NavItem
              key={lab.id}
              href={"#/labs/" + lab.slug}
              active={active === lab.slug}
            >
              <small>{lab.id}</small>
              {t.catalog[lab.text].short}
            </NavItem>
          ))}
        </nav>
        <div className="version">
          <Icon name="layers" />
          <span>
            {t.edition}
            <small>v0.1.0</small>
          </span>
        </div>
      </aside>
      <div className="body">
        <header>
          <div>
            {t.workspace} <span>/</span> <strong>{title}</strong>
          </div>
          <div>
            <Icon name="device" />
            {t.localWorkspace}
          </div>
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </>
  );
}
