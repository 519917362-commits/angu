-- 产品页标题与描述改造（2026-11-28）
--
-- 依据 GSC 2026-08-26 ~ 11-25：36 个产品页 1720 曝光 / 24 点击（CTR 1.4%），
-- 其中大量页面排在第 4–9 位却 0 点击。分语种看：
--   th 4.9%、vi 2.6% 正常；en 0.2%、zh 0.15% 明显异常 —— 只改 en / zh，不动 vi / th。
--
-- 两类问题：
--   1. 标题是「规格说明书」写法，主词后接一句描述性短语（— Crowd Safety / — Sports Court），
--      没有采购信号，和搜索结果里另外九个供应商长得一样；
--   2. 描述全是技术参数，没有一个字回答「多少钱、起订多少、多久到」——
--      这三个问题恰好是 B2B 访客决定点不点的依据。
--
-- 改法（不推翻主词，避免掉排名）：
--   - 标题：主词原样保留，后半段换成两个具体差异点（丝径/锌层/能级/标准）；
--   - 描述：技术规格压到前半句，后半句补「起价 + MOQ + 交期」，
--     全部取自产品表 price / moq / specifications.leadTime，不是编的。
--
-- 幂等：直接 SET 固定值，重复执行结果相同。
-- 执行：sqlite3 inquiries.db < migrations/2026-11-28-product-titles-ctr.sql

BEGIN;

-- 1) 球场围网：中文主词从「体育场围网」改为访客实际搜的「球场围网」
UPDATE products SET
  seo_title_en = 'Stadium & Court Fence 50mm — 3.0mm Wire, 6m High',
  seo_title_zh = '球场围网 50mm — 3.0mm 丝径，最高 6m',
  seo_description_en = 'Sports court chain link fence: 3.0 mm wire, 50 mm mesh, ≥120 g/m² zinc, ASTM A392, heights 3–6 m. From $35/m², MOQ 200 m², 7–15 days.',
  seo_description_zh = '球场围网：3.0 mm 丝径、50 mm 网孔、热镀锌 ≥120 g/m²，符合 ASTM A392，高度 3–6 m。35 美元/m² 起，起订 200 m²，交期 7–15 天。',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'stadium-fence-50mm';

-- 2) 刀片刺绳
UPDATE products SET
  seo_title_en = 'Razor Barbed Wire BTO-22 — Concertina, 120g Zinc',
  seo_title_zh = '刀片刺绳 BTO-22 — 蛇腹形，锌层 120g/m²',
  seo_description_en = 'BTO-22 concertina razor wire: blade and core ≥120 g/m² zinc, YB/T 4361, coil Ø450–600 mm. From $12/coil, MOQ 100 coils, 5–10 days FOB Tianjin.',
  seo_description_zh = 'BTO-22 蛇腹形刀刺网：刀片与芯线锌层 ≥120 g/m²，符合 YB/T 4361，圈径 450–600 mm。12 美元/卷起，起订 100 卷，交期 5–10 天，天津港交货。',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'razor-barbed-wire-bto22';

-- 3) 菱形网（链环围栏）：中文补「菱形网」精确词
UPDATE products SET
  seo_title_en = 'Chain Link Fence 50mm — Hot-Dip Galvanized, 2.5mm',
  seo_title_zh = '菱形网 50mm — 热镀锌围栏，2.5mm 丝径',
  seo_description_en = 'Chain link fence 50 mm: 2.5 mm wire, 60–120 g/m² zinc, EN 10223-3, heights 1.0–4.0 m. From $25/roll, MOQ 50 rolls, 7–15 days FOB Tianjin.',
  seo_description_zh = '菱形网围栏 50 mm：2.5 mm 丝径，锌层 60–120 g/m²，符合 EN 10223-3，高度 1.0–4.0 m。25 美元/卷起，起订 50 卷，交期 7–15 天，天津港交货。',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'chain-link-fence-50mm';

-- 4) HESCO：标题把 "Blast Wall" 换成访客搜的 "Bastion Wall"，
--    原来的 "force protection" 是军方术语，采购不这么搜
UPDATE products SET
  seo_title_en = 'HESCO Bastion Wall 1×1×1m — 4.0mm Wire, MIL-Spec',
  seo_title_zh = 'HESCO 防爆墙 1×1×1m — 4.0mm 焊接钢丝',
  seo_description_en = 'HESCO bastion barrier 1×1×1 m: 4.0 mm welded mesh, geotextile lined, STANAG 2280 and MIL-STD-810. From $45/unit, MOQ 100, 7–15 days, ships flat.',
  seo_description_zh = 'HESCO 防爆墙 1×1×1 m：4.0 mm 焊接钢丝、内衬土工布，符合 STANAG 2280 与 MIL-STD-810。45 美元/件起，起订 100 件，交期 7–15 天，平板运输。',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'hesco-bastion-blast-wall-1x1x1m';

-- 5) 六角网
UPDATE products SET
  seo_title_en = 'Hexagonal Wire Mesh 25mm — Chicken Wire, 0.8mm',
  seo_title_zh = '六角网 25mm — 养鸡网 / 抹灰网，0.8mm 丝径',
  seo_description_en = 'Hexagonal wire mesh 25 mm: 0.8 mm wire, hot-dipped ≥80 g/m², EN 10223-2, rolls 1.0–2.0 m × 30 m. From $22/roll, MOQ 50, 5–12 days.',
  seo_description_zh = '六角网 25 mm：0.8 mm 丝径，热镀锌 ≥80 g/m²，符合 EN 10223-2，卷宽 1.0–2.0 m、长 30 m。22 美元/卷起，起订 50 卷，交期 5–12 天。',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'hexagonal-wire-mesh-25mm';

-- 6) 演唱会护栏：这是 stage-barrier-1.2m-aluminum 的 301 承接页，
--    原来标题只有 "Concert Crowd Barrier — galvanized, modular"，没有承载能力数字
UPDATE products SET
  seo_title_en = 'Concert Crowd Barrier 1.1×2.0m — Steel, 300 kg/m',
  seo_title_zh = '演唱会人群护栏 1.1×2.0m — 钢制，承压 300 kg/m',
  seo_description_en = 'Steel crowd control barrier: 1.1 × 2.0 m panel, 40×40×2.0 mm frame, 300 kg/m crowd load, powder-coated. From $35/panel, MOQ 50, 7–12 days.',
  seo_description_zh = '钢制人群隔离护栏：单片 1.1 × 2.0 m，40×40×2.0 mm 方管框架，承压 300 kg/m，静电喷涂。35 美元/片起，起订 50 片，交期 7–12 天。',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'concert-crowd-barrier';

-- 7) 被动拦石网：GSC 里 "100kj"（无空格）排 9.2，"100 kj" 排 4，
--    说明空格写法不一致会被当成不同词，标题里去掉空格
UPDATE products SET
  seo_title_en = 'Passive Rockfall Barrier 100kJ — GL-100, ETAG 027',
  seo_title_zh = '被动拦石网 100kJ — GL-100，符合 ETAG 027',
  seo_description_en = 'Passive rockfall barrier GL-100: ring net, 100 kJ energy class, ETAG 027 and GB/T 31444. From $120/linear m, MOQ 200 m, FOB Tianjin.',
  seo_description_zh = '被动拦石网 GL-100：环形网，100 kJ 能级，符合 ETAG 027 与 GB/T 31444。120 美元/延米起，起订 200 延米，天津港交货。',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'passive-slope-protection-barrier-gl100';

COMMIT;
