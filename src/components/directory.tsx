import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, estimateMonthly, formatMoney, items, logoPath, middleRange, previewPath, type BillingCycle, type CategoryId, type PricingModel } from "../lib/catalog";
import { DEFAULT_GALLERIES, DEFAULT_STORAGE_GB } from "../lib/constants";
import { fmt } from "../lib/i18n";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import type { Messages } from "../lib/i18n/en";
import { catLabel, modelLabel, unitLabel } from "../lib/labels";

interface DiscoveredItem { slug: string; name: string; website: string; githubUrl: string; description: string; topic: string; stars: number; license: string; sourceUpdatedAt: string; }

export function DirectoryView(props: { locale: SiteLocale; m: Messages }) {
  const { locale, m } = props;
  const [storageGb, setStorageGb] = useState(DEFAULT_STORAGE_GB);
  const [galleries, setGalleries] = useState(DEFAULT_GALLERIES);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [modelFilter, setModelFilter] = useState<PricingModel | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"rec" | "low" | "high" | "name">("rec");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [limit, setLimit] = useState(24);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [discovered, setDiscovered] = useState<DiscoveredItem[]>([]);
  const [presetMsg, setPresetMsg] = useState("");

  useEffect(() => {
    fetch("/api/discovery/items").then((r) => (r.ok ? r.json() : null)).then((raw) => {
      const d = raw as { ok?: boolean; items?: DiscoveredItem[] } | null;
      if (d?.ok && Array.isArray(d.items)) setDiscovered(d.items.slice(0, 6));
    }).catch(() => {});
  }, []);

  const inputs = useMemo(() => ({ storageGb, galleries, cycle }), [storageGb, galleries, cycle]);
  const range = useMemo(() => middleRange(inputs), [inputs]);
  const catCounts = useMemo(() => { const map: Record<string, number> = { all: items.length }; for (const c of CATEGORIES) map[c] = 0; for (const it of items) map[it.cat] = (map[it.cat] || 0) + 1; return map; }, []);
  const ossCount = useMemo(() => items.filter((it) => it.model === "oss").length, []);
  const rateCount = useMemo(() => items.filter((it) => it.rate !== null).length, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (modelFilter !== "all" && it.model !== modelFilter) return false;
      if (q && !`${it.name} ${it.desc} ${it.cat} ${it.oss?.license || ""} ${it.rate?.note || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return [...list].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      const ea = estimateMonthly(a, inputs); const eb = estimateMonthly(b, inputs);
      if (sort === "low") return (ea ?? 1e9) - (eb ?? 1e9) || a.name.localeCompare(b.name);
      if (sort === "high") return (eb ?? -1) - (ea ?? -1) || a.name.localeCompare(b.name);
      const rank = (x: typeof a) => (x.model === "commercial" ? 0 : x.model === "freemium" ? 1 : x.model === "oss" ? 2 : 3);
      return rank(a) - rank(b) || (b.oss?.stars || 0) - (a.oss?.stars || 0) || a.name.localeCompare(b.name);
    });
  }, [cat, modelFilter, query, sort, inputs]);

  const visible = filtered.slice(0, limit);
  const toggleCompare = (slug: string) => setCompareSlugs((p) => p.includes(slug) ? p.filter((x) => x !== slug) : p.length >= 2 ? [p[1], slug] : [...p, slug]);
  const savePreset = async () => {
    setPresetMsg("");
    try {
      const r = await fetch("/api/presets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label: `${storageGb}GB · ${galleries} gal (${cycle})`, storageGb, galleries, cycle }) });
      if (r.status === 401) { setPresetMsg(m.signInRequiredPreset); return; }
      setPresetMsg(r.ok ? m.ctaSavedPreset : m.buyCheckoutErr);
    } catch { setPresetMsg(m.buyCheckoutErr); }
  };
  const priceDisplay = (it: typeof items[number]) => {
    const est = estimateMonthly(it, inputs);
    return est === null ? m.modelQuote : est === 0 ? m.freeLabel : `${formatMoney(est)}${m.perMoSuffix}`;
  };

  return (
    <main className="lf-main">
      <section className="lf-masthead">
        <span className="lf-eyebrow">{fmt(m.badgeCount, { count: items.length })}</span>
        <h1>{m.heroTitle}</h1>
        <p>{m.heroSubtitle}</p>
        <div className="lf-stat-bar">
          <div><span className="lf-stat-val">{items.length}</span><span className="lf-stat-lbl">{m.colPlatform}</span></div>
          <div><span className="lf-stat-val">{rateCount}</span><span className="lf-stat-lbl">{m.filterVerifiedUsd}</span></div>
          <div><span className="lf-stat-val">{ossCount}</span><span className="lf-stat-lbl">{m.filterOss}</span></div>
        </div>
      </section>

      <section className="lf-est-band" aria-label="Studio Storage Estimator">
        <div className="lf-field"><label htmlFor="lf-storage">{m.storageLabel}</label><input id="lf-storage" type="number" min={10} max={500000} step={100} value={storageGb} onChange={(e) => setStorageGb(Math.max(10, Number(e.target.value) || DEFAULT_STORAGE_GB))} /></div>
        <div className="lf-field"><label htmlFor="lf-galleries">{m.galleriesLabel}</label><input id="lf-galleries" type="number" min={1} max={5000} value={galleries} onChange={(e) => setGalleries(Math.max(1, Number(e.target.value) || DEFAULT_GALLERIES))} /></div>
        <div className="lf-field"><label htmlFor="lf-cycle">{m.cycleLabel}</label><select id="lf-cycle" value={cycle} onChange={(e) => setCycle(e.target.value as BillingCycle)}><option value="annual">{m.cycleAnnual}</option><option value="monthly">{m.cycleMonthly}</option></select></div>
        <div><span className="lf-est-readout-lbl">{m.estLabel} ({fmt(m.estRangeNote, { n: range.sampleCount })})</span><div className="lf-est-readout-val">{formatMoney(range.low)} – {formatMoney(range.high)}{m.perMoSuffix}</div></div>
        <div className="lf-est-ctas">
          <a className="lf-btn lf-btn-cobalt" href={localizePath(`/export?storageGb=${storageGb}&galleries=${galleries}&cycle=${cycle}`, locale)}>{m.ctaWorkbook}</a>
          <button type="button" className="lf-btn lf-btn-outline" onClick={savePreset}>{m.ctaSavePreset}</button>
        </div>
      </section>
      {presetMsg && <p style={{ marginTop: -12, marginBottom: 16, textAlign: "center", fontSize: 13, color: "var(--lf-cobalt)" }}>{presetMsg}</p>}

      <div className="lf-pill-row" role="tablist" aria-label={m.colCategory}>
        <button type="button" className={`lf-pill ${cat === "all" ? "is-active" : ""}`} onClick={() => { setCat("all"); setLimit(24); }}><span>{m.catAll}</span><span className="lf-pill-cnt">{catCounts.all}</span></button>
        {CATEGORIES.map((c) => <button key={c} type="button" className={`lf-pill ${cat === c ? "is-active" : ""}`} onClick={() => { setCat(c); setLimit(24); }}><span>{catLabel(c, m)}</span><span className="lf-pill-cnt">{catCounts[c] || 0}</span></button>)}
      </div>

      <div className="lf-toolbar">
        <input className="lf-search" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(24); }} placeholder={m.searchPlaceholder} aria-label={m.searchPlaceholder} />
        <select className="lf-select" value={modelFilter} onChange={(e) => { setModelFilter(e.target.value as PricingModel | "all"); setLimit(24); }} aria-label={m.colModel}>
          <option value="all">{m.filterAllPricing}</option><option value="commercial">{m.filterVerifiedUsd}</option><option value="freemium">{m.filterFreemium}</option><option value="oss">{m.filterOss}</option><option value="quote">{m.filterQuote}</option>
        </select>
        <select className="lf-select" value={sort} onChange={(e) => setSort(e.target.value as "rec" | "low" | "high" | "name")} aria-label="Sort">
          <option value="rec">{m.sortRecommended}</option><option value="low">{m.sortLowest}</option><option value="high">{m.sortHighest}</option><option value="name">{m.sortName}</option>
        </select>
        <div className="lf-view-toggle" role="group" aria-label="View mode">
          <button type="button" className={view === "grid" ? "is-active" : ""} onClick={() => setView("grid")}>{m.viewGrid}</button>
          <button type="button" className={view === "table" ? "is-active" : ""} onClick={() => setView("table")}>{m.viewTable}</button>
        </div>
      </div>

      <div className="lf-meta-bar"><span>{fmt(m.showingCount, { shown: visible.length, total: filtered.length })}</span>{compareSlugs.length > 0 && <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>}</div>

      {view === "grid" ? (
        <div className="lf-card-grid">
          {visible.map((it) => (
            <article key={it.slug} className="lf-card">
              <a href={localizePath(`/tools/${it.slug}`, locale)}><img className="lf-card-thumb" src={previewPath(it.slug)} alt={`${it.name} homepage preview`} width={480} height={300} loading="lazy" /></a>
              <div className="lf-card-body">
                <div className="lf-card-head"><img className="lf-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={28} height={28} loading="lazy" /><a className="lf-card-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a></div>
                <div className="lf-badges"><span className="lf-badge">{catLabel(it.cat, m)}</span><span className={`lf-badge ${it.model === "commercial" ? "lf-badge-commercial" : it.model === "freemium" ? "lf-badge-freemium" : it.model === "oss" ? "lf-badge-oss" : ""}`}>{modelLabel(it.model, m)}</span></div>
                <p className="lf-card-desc">{it.rate?.note || it.desc}</p>
                <div className="lf-card-foot"><div><div className="lf-price-val">{priceDisplay(it)}</div><div className="lf-price-unit">{unitLabel(it.rate, it.model, m)}</div></div><button type="button" className="lf-btn lf-btn-outline" style={{ padding: "5px 10px", fontSize: 12 }} onClick={() => toggleCompare(it.slug)}>{compareSlugs.includes(it.slug) ? "✓ " : ""}{m.btnCompare}</button></div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="lf-table-wrap">
          <table className="lf-table">
            <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colModel}</th><th>{m.colUnit}</th><th>{m.colEstMo}</th><th>{m.colAction}</th></tr></thead>
            <tbody>
              {visible.map((it) => (
                <tr key={it.slug}>
                  <td><div className="lf-name-cell"><img className="lf-logo" src={logoPath(it.slug)} alt={`${it.name} logo`} width={28} height={28} loading="lazy" /><a href={localizePath(`/tools/${it.slug}`, locale)} style={{ textDecoration: "none", fontWeight: 600 }}>{it.name}</a></div></td>
                  <td><span className="lf-badge">{catLabel(it.cat, m)}</span></td>
                  <td><span className={`lf-badge ${it.model === "commercial" ? "lf-badge-commercial" : it.model === "freemium" ? "lf-badge-freemium" : it.model === "oss" ? "lf-badge-oss" : ""}`}>{modelLabel(it.model, m)}</span></td>
                  <td style={{ color: "var(--lf-ink-muted)" }}>{unitLabel(it.rate, it.model, m)}</td>
                  <td style={{ fontFamily: "var(--lf-font-mono)", fontWeight: 600 }}>{priceDisplay(it)}</td>
                  <td><div style={{ display: "flex", gap: 6 }}><button type="button" className="lf-btn lf-btn-outline" style={{ padding: "4px 9px", fontSize: 12 }} onClick={() => toggleCompare(it.slug)}>{compareSlugs.includes(it.slug) ? "✓ " : ""}{m.btnCompare}</button><a className="lf-btn lf-btn-ghost" style={{ padding: "4px 8px", fontSize: 12 }} href={localizePath(`/tools/${it.slug}`, locale)}>{m.btnDetails}</a></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > visible.length && <div className="lf-load-more"><button type="button" className="lf-btn lf-btn-outline" onClick={() => setLimit((n) => n + 24)}>{fmt(m.loadMore, { remaining: filtered.length - visible.length })}</button></div>}

      {discovered.length > 0 && (
        <section className="lf-section">
          <div className="lf-section-head"><h2>{m.ossSectionTitle}</h2><p>{m.ossSectionSub}</p></div>
          <div className="lf-grid-3">
            {discovered.map((d) => (
              <article key={d.slug} className="lf-panel-soft">
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 6 }}>
                  <strong style={{ fontFamily: "var(--lf-font-display)", fontSize: 17 }}><a href={d.githubUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>{d.name}</a></strong>
                  <span className="lf-badge lf-badge-oss">{d.license} · {d.stars.toLocaleString("en-US")}★</span>
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "var(--lf-ink-muted)" }}>{d.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="lf-section lf-panel-soft"><h3 style={{ fontSize: 17, marginBottom: 6 }}>{m.disclaimerTitle}</h3><p style={{ margin: 0, fontSize: 13.5, color: "var(--lf-ink-muted)" }}>{m.disclaimerBody}</p></section>

      {compareSlugs.length > 0 && (
        <div className="lf-compare-bar" role="status">
          <span>{fmt(m.compareBarSelected, { n: compareSlugs.length })}</span>
          {compareSlugs.length === 2 && <a className="lf-btn lf-btn-cobalt" style={{ padding: "6px 12px", fontSize: 12.5 }} href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>{m.compareBarOpen}</a>}
          <button type="button" className="lf-btn lf-btn-outline" style={{ padding: "6px 10px", fontSize: 12.5 }} onClick={() => setCompareSlugs([])}>{m.compareBarClear}</button>
        </div>
      )}
    </main>
  );
}
