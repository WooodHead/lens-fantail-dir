import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";

export function catLabel(cat: CategoryId, m: Messages): string {
  if (cat === "client-galleries") return m.catGalleries;
  if (cat === "studio-crm") return m.catCrm;
  if (cat === "ai-culling-editing") return m.catEditing;
  if (cat === "portfolio-print") return m.catPortfolio;
  return m.catDam;
}
export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}
export function unitLabel(rate: RateCard | null, model: PricingModel, m: Messages): string {
  if (model === "oss") return "$0 / SPDX";
  if (!rate) return m.unitQuote;
  if (rate.unit === "per_tb") return m.unitPerTb;
  if (rate.unit === "per_user") return m.unitPerUser;
  return m.unitFlatTier;
}
