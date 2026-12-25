import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../src/data/collections";
import { bySlug, estimateMonthly, items, middleRange, pricedItems } from "../src/lib/catalog";
import { buildPhotoWorkbook } from "../src/lib/workbook";
import { createApi } from "../src/worker/api";

describe("LensFantail catalog and pricing formulas", () => {
  it("loads 172 verified platforms across 5 categories with 46 modeled plans", () => {
    assert.equal(items.length, 172);
    assert.equal(pricedItems.length, 46);
    assert.equal(new Set(items.map((x) => x.cat)).size, 5);
  });

  it("computes per_tb cloud storage pricing rounded up to 1 TB increments", () => {
    const b2 = bySlug.get("backblaze-b2-p");
    const ws = bySlug.get("wasabi-photo");
    assert.ok(b2 && ws);
    assert.equal(estimateMonthly(b2, { storageGb: 500, galleries: 10, cycle: "annual" }), 6.95);
    assert.equal(estimateMonthly(b2, { storageGb: 1000, galleries: 15, cycle: "annual" }), 6.95);
    assert.equal(estimateMonthly(b2, { storageGb: 2500, galleries: 30, cycle: "monthly" }), 20.85);
    assert.equal(estimateMonthly(ws, { storageGb: 5000, galleries: 40, cycle: "annual" }), 39.95);
  });

  it("computes flat_tier gallery, CRM, culling, and portfolio pricing across cycles", () => {
    const px = bySlug.get("pixieset");
    assert.ok(px);
    assert.equal(estimateMonthly(px, { storageGb: 1000, galleries: 15, cycle: "annual" }), 8);
    assert.equal(estimateMonthly(px, { storageGb: 1000, galleries: 15, cycle: "monthly" }), 10);
    const hb = bySlug.get("honeybook");
    assert.ok(hb);
    assert.equal(estimateMonthly(hb, { storageGb: 1000, galleries: 15, cycle: "annual" }), 30);
    assert.equal(estimateMonthly(hb, { storageGb: 1000, galleries: 15, cycle: "monthly" }), 36);
    const fm = bySlug.get("format");
    assert.ok(fm);
    assert.equal(estimateMonthly(fm, { storageGb: 500, galleries: 10, cycle: "annual" }), 10);
    assert.equal(estimateMonthly(fm, { storageGb: 500, galleries: 10, cycle: "monthly" }), 14);
  });

  it("computes per_user seat base pricing (Cal.com, Bonsai, Frame.io)", () => {
    const cal = bySlug.get("cal-photo");
    const bn = bySlug.get("bonsai-photo");
    const fr = bySlug.get("frame-io");
    assert.ok(cal && bn && fr);
    assert.equal(estimateMonthly(cal, { storageGb: 1000, galleries: 15, cycle: "annual" }), 12);
    assert.equal(estimateMonthly(bn, { storageGb: 1000, galleries: 15, cycle: "annual" }), 9);
    assert.equal(estimateMonthly(bn, { storageGb: 1000, galleries: 15, cycle: "monthly" }), 15);
    assert.equal(estimateMonthly(fr, { storageGb: 1000, galleries: 15, cycle: "annual" }), 15);
  });

  it("models 15 clean-SPDX active open-source repos at $0", () => {
    const oss = items.filter((x) => x.model === "oss");
    assert.equal(oss.length, 15);
    for (const r of oss) {
      assert.equal(estimateMonthly(r, { storageGb: 5000, galleries: 50, cycle: "annual" }), 0);
      assert.ok(r.oss && r.oss.license && r.oss.license !== "NOASSERTION" && !r.oss.archived);
    }
  });

  it("computes non-empty middle 60% monthly range across 31 paid rate cards", () => {
    const rng = middleRange({ storageGb: 1000, galleries: 15, cycle: "annual" });
    assert.equal(rng.sampleCount, 31);
    assert.ok(rng.low > 0 && rng.high >= rng.low);
  });

  it("validates 30 compare pairs, 24 budget scenarios, and 4 guides", () => {
    assert.equal(COMPARE_PAIRS.length, 30);
    assert.equal(BUDGET_SCENARIOS.length, 24);
    assert.equal(GUIDES.length, 4);
    for (const p of COMPARE_PAIRS) {
      const parts = p.slug.split("-vs-");
      assert.equal(parts.length, 2, `bad pair slug: ${p.slug}`);
      assert.ok(bySlug.has(parts[0]) && bySlug.has(parts[1]), `missing slug in ${p.slug}`);
    }
  });

  it("builds valid Pro and Sample Excel workbook ZIP bytes", () => {
    const pro = buildPhotoWorkbook({ mode: "pro", inputs: { storageGb: 1000, galleries: 15, cycle: "annual" } });
    const sample = buildPhotoWorkbook({ mode: "sample", inputs: { storageGb: 1000, galleries: 15, cycle: "monthly" } });
    assert.equal(pro[0], 0x50); assert.equal(pro[1], 0x4b);
    assert.ok(pro.length > sample.length);
  });

  it("serves health, blocks cross-origin POST, gates pro export, and allows empty logout", async () => {
    const api = createApi();
    const health = await api.request("https://lensfantail.windseed.app/api/health");
    assert.equal(health.status, 200);
    const body = (await health.json()) as { ok: boolean; productId: string; count: number; priced: number };
    assert.equal(body.ok, true);
    assert.equal(body.productId, "lens-fantail-dir");
    assert.equal(body.count, 172);
    assert.equal(body.priced, 46);

    const xorig = await api.request("https://lensfantail.windseed.app/api/submissions", {
      method: "POST", headers: { Origin: "https://evil.example", "Content-Type": "application/json" }, body: "{}",
    });
    assert.equal(xorig.status, 403);
    const proDl = await api.request("https://lensfantail.windseed.app/api/export/workbook?mode=pro");
    assert.equal(proDl.status, 401);
    const emptyOut = await api.request("https://lensfantail.windseed.app/api/account/logout", {
      method: "POST", headers: { Origin: "https://lensfantail.windseed.app" },
    });
    assert.notEqual(emptyOut.status, 415);
  });
});
