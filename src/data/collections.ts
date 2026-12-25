import type { BillingCycle } from "../lib/catalog";

export interface ComparePair { slug: string; title: string; focus: string; }
export interface BudgetScenario { slug: string; title: string; persona: string; storageGb: number; galleries: number; cycle: BillingCycle; }
export interface GuideMeta { slug: string; publishedDate: string; titleEn: string; titleZh: string; summaryEn: string; summaryZh: string; }

export const COMPARE_PAIRS: ComparePair[] = [
  { slug: "pixieset-vs-pic-time", title: "Pixieset vs Pic-Time", focus: "1 TB Pro storage & RAW support vs 100 GB Pro with global print labs and multi-brand add-ons." },
  { slug: "pixieset-vs-cloudspot", title: "Pixieset vs CloudSpot", focus: "Commission-free Basic at $8/mo vs CloudSpot $7 Entry (15% fee) and $17 Lite (0% fee)." },
  { slug: "pixieset-vs-smugmug", title: "Pixieset vs SmugMug", focus: "1 TB capped Pro tier at $24/mo vs SmugMug unlimited photo storage starting at $20/mo." },
  { slug: "pixieset-vs-instaproofs", title: "Pixieset vs Instaproofs", focus: "Popular wedding gallery suite vs $4.08/mo annual Starter with 0% print commission." },
  { slug: "pixieset-vs-pixpa", title: "Pixieset vs Pixpa", focus: "Dedicated client gallery pricing vs combined portfolio site + gallery starting at $5.40/mo." },
  { slug: "pic-time-vs-cloudspot", title: "Pic-Time vs CloudSpot", focus: "10 GB free starter and automated print stores vs 5 GB free and suite upgrades at $34–$50/mo." },
  { slug: "pic-time-vs-smugmug", title: "Pic-Time vs SmugMug", focus: "Design-led gallery storefront vs unlimited archive hosting with $10/mo RAW add-on." },
  { slug: "pic-time-vs-instaproofs", title: "Pic-Time vs Instaproofs", focus: "Marketing automations and 4K video tiers vs budget-friendly $49/yr Starter plan." },
  { slug: "cloudspot-vs-smugmug", title: "CloudSpot vs SmugMug", focus: "Gallery + studio manager bundle vs unlimited photo hosting with 1 TB RAW option." },
  { slug: "smugmug-vs-pixpa", title: "SmugMug vs Pixpa", focus: "Unlimited storage at $20–$37/mo vs lean $5.40–$9/mo annual portfolio and gallery bundles." },
  { slug: "honeybook-vs-dubsado", title: "HoneyBook vs Dubsado", focus: "Starter $30/mo ann ($36 mo) with AI drafts vs Dubsado $335/yr ($35 mo) and Premier workflows." },
  { slug: "honeybook-vs-studio-ninja", title: "HoneyBook vs Studio Ninja", focus: "Full creative clientflow suite vs photography-focused $16–$40/mo CRM with 5 active starter jobs." },
  { slug: "honeybook-vs-sprout-studio", title: "HoneyBook vs Sprout Studio", focus: "Standalone client CRM vs combined gallery + CRM from $19/mo Lite to $69/mo Unlimited." },
  { slug: "honeybook-vs-17hats", title: "HoneyBook vs 17hats", focus: "Tiered $30–$83/mo annual plans vs 17hats single all-inclusive $600/yr ($50/mo) plan." },
  { slug: "dubsado-vs-studio-ninja", title: "Dubsado vs Studio Ninja", focus: "Flexible $35/$55 monthly workflow automation vs leaner $16/$27/$40 photography job tiers." },
  { slug: "dubsado-vs-sprout-studio", title: "Dubsado vs Sprout Studio", focus: "Client workflows without native galleries vs all-in-one shoots, galleries, and CRM." },
  { slug: "dubsado-vs-17hats", title: "Dubsado vs 17hats", focus: "$525/yr Premier automation plan vs $600/yr all-features solo studio suite." },
  { slug: "studio-ninja-vs-sprout-studio", title: "Studio Ninja vs Sprout Studio", focus: "Light CRM linking to Pic-Time/ShootProof vs built-in 50 GB to unlimited photo storage." },
  { slug: "moxie-photo-vs-bonsai-photo", title: "Moxie vs Bonsai", focus: "Flat $10–$32/mo annual freelancer CRM vs per-user $9–$49/user/mo agency billing." },
  { slug: "pluto-crm-vs-indie-photo", title: "Plutio vs Indy", focus: "Core $19/mo with optional $9 white-label vs $12.50/mo 2-year bundle and free tier." },
  { slug: "cal-photo-vs-acuity-photo", title: "Cal.com vs Acuity Scheduling", focus: "Free individual scheduling & $12/user Teams vs flat $16–$55/mo calendar tiers." },
  { slug: "session-photo-vs-acuity-photo", title: "Session vs Acuity Scheduling", focus: "Photography mini-session booking + 3 GB gallery vs general appointment calendars." },
  { slug: "light-blue-vs-studio-ninja", title: "Light Blue vs Studio Ninja", focus: "Device-based desktop+cloud sync from $47.50/mo vs cloud-first $16–$40/mo studio app." },
  { slug: "narrative-vs-filterpixel", title: "Narrative vs FilterPixel", focus: "$10–$20/mo annual culling plans vs $14.99–$64.99/mo unlimited culling + $7.99 extra shoots." },
  { slug: "photoroom-vs-clipping-magic", title: "Photoroom vs Clipping Magic", focus: "AI studio credit tiers from $7.50/mo vs $3.99–$74.99/mo background removal credits." },
  { slug: "evoto-vs-filterpixel", title: "Evoto vs FilterPixel", focus: "Credit-based AI retouching ($6.99/mo est. starter) vs flat annual culling subscriptions." },
  { slug: "format-vs-showit", title: "Format vs Showit", focus: "Portfolio + client galleries from $10/mo ann vs design-freedom sites from $259/yr." },
  { slug: "format-vs-squarespace-photo", title: "Format vs Squarespace", focus: "Photographer-built 100 GB–1 TB Pro plans vs general CMS starting at $19/mo ann." },
  { slug: "backblaze-b2-p-vs-wasabi-photo", title: "Backblaze B2 vs Wasabi", focus: "$6.95/TB/mo with 3x free egress vs $7.99/TB/mo with zero egress or API fees." },
  { slug: "immich-oss-vs-lychee-oss", title: "Immich vs Lychee", focus: "AGPL-3.0 high-scale photo/video backup vs MIT lightweight self-hosted photo gallery." },
];

export const BUDGET_SCENARIOS: BudgetScenario[] = [
  { slug: "solo-portrait-starter", title: "Solo Portrait Starter (50 GB)", persona: "New portrait photographer delivering 5 galleries/mo", storageGb: 50, galleries: 5, cycle: "annual" },
  { slug: "solo-portrait-monthly", title: "Solo Portrait (Monthly)", persona: "Month-to-month flexibility for a part-time shooter", storageGb: 50, galleries: 5, cycle: "monthly" },
  { slug: "mini-session-photographer", title: "Mini-Session Family Shooter", persona: "Seasonal family mini-sessions with online booking", storageGb: 100, galleries: 12, cycle: "annual" },
  { slug: "mini-session-monthly", title: "Mini-Session (Monthly)", persona: "Short peak-season booking and gallery delivery", storageGb: 100, galleries: 12, cycle: "monthly" },
  { slug: "wedding-solo-standard", title: "Solo Wedding Photographer (500 GB)", persona: "Full-time wedding shooter with 20 active galleries", storageGb: 500, galleries: 20, cycle: "annual" },
  { slug: "wedding-solo-1tb", title: "Wedding Studio Baseline (1 TB)", persona: "Default 1 TB gallery archive and 15 active shoots", storageGb: 1000, galleries: 15, cycle: "annual" },
  { slug: "wedding-solo-1tb-monthly", title: "Wedding Studio (1 TB Monthly)", persona: "Baseline 1 TB workload with monthly billing", storageGb: 1000, galleries: 15, cycle: "monthly" },
  { slug: "elopement-destination", title: "Elopement & Travel Studio", persona: "Lean CRM + 200 GB portfolio & gallery delivery", storageGb: 200, galleries: 8, cycle: "annual" },
  { slug: "newborn-maternity-studio", title: "Newborn & Maternity Studio", persona: "High-touch proofing galleries plus studio contracts", storageGb: 300, galleries: 10, cycle: "annual" },
  { slug: "headshot-commercial-solo", title: "Commercial Headshot Photographer", persona: "Fast turnaround proofing for corporate clients", storageGb: 400, galleries: 18, cycle: "annual" },
  { slug: "ecommerce-product-studio", title: "E-Commerce Product Studio", persona: "AI background removal + 1 TB asset storage", storageGb: 1000, galleries: 25, cycle: "annual" },
  { slug: "event-conference-team", title: "Conference & Event Shooter", persona: "Rapid AI culling and high-volume galleries", storageGb: 2000, galleries: 30, cycle: "annual" },
  { slug: "real-estate-media-team", title: "Real Estate Media Studio", persona: "Daily turnaround deliveries and 2 TB cloud archive", storageGb: 2000, galleries: 60, cycle: "annual" },
  { slug: "boudoir-boutique-studio", title: "Boutique Portrait Studio", persona: "Private proofing galleries and print album sales", storageGb: 600, galleries: 12, cycle: "annual" },
  { slug: "multi-photographer-collective", title: "Multi-Photographer Studio (3 TB)", persona: "2–3 shooters sharing client workflows and archive", storageGb: 3000, galleries: 40, cycle: "annual" },
  { slug: "multi-photographer-monthly", title: "Multi-Shooter Studio (Monthly)", persona: "3 TB active storage with month-to-month contracts", storageGb: 3000, galleries: 40, cycle: "monthly" },
  { slug: "high-volume-wedding-team", title: "High-Volume Wedding Team (5 TB)", persona: "Associate team archiving full-season weddings", storageGb: 5000, galleries: 50, cycle: "annual" },
  { slug: "high-volume-wedding-monthly", title: "High-Volume Team (5 TB Monthly)", persona: "5 TB active cloud tier billed monthly", storageGb: 5000, galleries: 50, cycle: "monthly" },
  { slug: "raw-backup-archive-10tb", title: "RAW Cold/Hot Archive (10 TB)", persona: "Per-TB S3 cloud backup benchmark (Backblaze/Wasabi)", storageGb: 10000, galleries: 40, cycle: "annual" },
  { slug: "raw-backup-archive-25tb", title: "Studio RAW Vault (25 TB)", persona: "Multi-year RAW archive comparing per-TB egress fees", storageGb: 25000, galleries: 60, cycle: "annual" },
  { slug: "commercial-agency-50tb", title: "Commercial Agency Vault (50 TB)", persona: "Large ad agency testing per-TB cloud storage scale", storageGb: 50000, galleries: 100, cycle: "annual" },
  { slug: "fine-art-print-seller", title: "Fine Art Print Photographer", persona: "Zero-commission print storefront with 1 TB archive", storageGb: 1000, galleries: 8, cycle: "annual" },
  { slug: "hybrid-photo-video-creator", title: "Hybrid Photo + Video Creator", persona: "4K gallery clips, Frame.io reviews, and 2 TB vault", storageGb: 2000, galleries: 20, cycle: "annual" },
  { slug: "self-hosted-oss-studio", title: "Self-Hosted Open-Source Studio", persona: "Technical studio pairing Immich/Lychee + B2 archive", storageGb: 2000, galleries: 15, cycle: "annual" },
];

export const GUIDES: GuideMeta[] = [
  { slug: "client-photo-gallery-pricing-2026", publishedDate: "2026-12-25", titleEn: "2026 Client Photo Gallery Pricing & Commission Guide", titleZh: "2026 客户选片画廊定价与销售抽成指南", summaryEn: "Compare Pixieset, Pic-Time, CloudSpot, SmugMug, Instaproofs, and Pixpa across free tiers, storage caps, RAW add-ons, and storefront fees.", summaryZh: "按免费额度、存储上限、RAW 扩展与商店抽成对比 Pixieset、Pic-Time、CloudSpot、SmugMug、Instaproofs 与 Pixpa。" },
  { slug: "photography-studio-crm-pricing-2026", publishedDate: "2026-12-25", titleEn: "Photography Studio CRM & Booking Software Fees (2026)", titleZh: "2026 摄影工作室 CRM 与预约软件费用对比", summaryEn: "Break down HoneyBook, Dubsado, Studio Ninja, Sprout Studio, 17hats, Light Blue, Moxie, Bonsai, Plutio, Cal.com, Session, and Acuity tiers.", summaryZh: "拆解 HoneyBook、Dubsado、Studio Ninja、Sprout Studio、17hats、Light Blue、Moxie、Bonsai、Plutio、Cal.com、Session 与 Acuity 档位。" },
  { slug: "ai-culling-and-portfolio-fees-2026", publishedDate: "2026-12-25", titleEn: "AI Culling, Retouching, Portfolio & Cloud Storage Fees (2026)", titleZh: "2026 AI 筛片修图、作品集网站与云存储费用对比", summaryEn: "Analyze Narrative, FilterPixel, Evoto, Photoroom, Clipping Magic, Krea, Format, Showit, Squarespace, Backblaze B2, and Wasabi per-TB math.", summaryZh: "对比 Narrative、FilterPixel、Evoto、Photoroom、Clipping Magic、Krea、Format、Showit、Squarespace 与 Backblaze B2/Wasabi 按 TB 计费。" },
  { slug: "open-source-photo-gallery-raw-and-dam-audit-2026", publishedDate: "2026-12-25", titleEn: "2026 Open-Source Photo Gallery, RAW & DAM License Audit", titleZh: "2026 开源相册、RAW 修图与素材管理仓库许可证核查", summaryEn: "Audit 15 active clean-SPDX GitHub repositories totaling 272,308 stars plus 2 media-skipped active OSS repos and 4 excluded repositories.", summaryZh: "核查 15 个已入库且许可清晰的活跃 GitHub 仓库（共 272,308 星标），并说明 2 个预览缺失项与 4 个排除仓库。" },
];
