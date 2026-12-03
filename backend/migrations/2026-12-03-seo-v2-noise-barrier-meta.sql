-- SEO v2（2026-12-03 GSC 实时版）· 声屏障标题与 Meta 第 1 批
-- 方案：noise-barrier-seo-execution-growth-plan-v2-2026-12-03.md §5（M-01 / M-04 / M-05 / M-08 / M-09）
--
-- 只改 SEO 字段，不动正文。改动原则：
-- 1. 方案原文里的「EN 1793」不写进 Meta：站内产品规格口径是 GB/T 19889 / ISO 717，
--    EN 1793 资料只是「按询盘提供」，写进摘要等于对外承诺一项未落实的检测。
-- 2. 方案原文「10–15 day lead time」与 DB lead_time_days（标准款 10-20）不一致，按 DB 写 10–20。
-- 3. 方案 M-02「Anping」与 M-03 成本页暂不动：M-02 对应的 /en/products/noise-barrier 已 301 到
--    /noise-barrier/products（在 pillars.ts 维护）；M-03 成本页排名 5.6 稳定，标题改动风险大于收益，
--    且方案 §12 #2（是否出现明确价格区间）未拍板。
-- 4. 泰语（th）的支柱页与产品页标题排名稳定（桥梁页 5.5），不动。
-- 5. 博客两篇 updated_at 同步改到今天，sitemap lastmod 才会反映改动。
--
-- 执行：cp inquiries.db /opt/backups/inquiries-before-seo-v2-$(date +%Y%m%d-%H%M%S).db
--       sqlite3 inquiries.db < migrations/2026-12-03-seo-v2-noise-barrier-meta.sql

BEGIN;

-- M-01 / M-08 / M-09：声屏障支柱页（site_config 覆盖代码里的 seoContent）
UPDATE site_config SET
  value_en = 'Noise Barrier Manufacturer for Highway, Rail & Bridge | Angu',
  value_zh = '声屏障厂家：公路、桥梁、轨道隔音屏障 | 安固丝网',
  value_vi = 'Tường Chắn Âm Cao Tốc, Cầu, Đường Sắt | Angu',
  updated_at = CURRENT_TIMESTAMP
WHERE key = 'noise_barrier_seo_title';

UPDATE site_config SET
  value_en = 'Metal, transparent and rail noise barriers for highway, bridge and metro projects. MOQ from 50 m², 10–20 day production, FOB Tianjin, ISO 9001 factory.',
  value_zh = '安平 ISO 9001 工厂直供公路声屏障、桥梁透明隔音屏障、轨道交通隔音屏障，50 m² 起订，10–20 天生产，FOB 天津。',
  value_vi = 'Nhà máy sản xuất tường chắn âm kim loại và trong suốt cho cao tốc, cầu và đường sắt. MOQ từ 50 m², sản xuất 10–20 ngày, FOB Thiên Tân.',
  updated_at = CURRENT_TIMESTAMP
WHERE key = 'noise_barrier_seo_description';

-- 中文关键词补繁体同义词（方案 C-08 / §6.4）
UPDATE site_config SET
  value_zh = '声屏障, 隔音屏障, 噪音屏障, 隔聲屏障, 隔音牆, 隔音墙, 声屏障厂家, 公路声屏障, 高速声屏障, 工厂声屏障, 桥梁声屏障, 桥梁透明声屏障, 轨道交通声屏障, 地铁声屏障, 吸声型声屏障, 热镀锌声屏障, 声屏障价格, 声屏障报价, 声屏障出口, STC 32–34, NRC 0.85, MOQ 50平方米',
  updated_at = CURRENT_TIMESTAMP
WHERE key = 'noise_barrier_seo_keywords';

-- M-05：类型对比（展示 150、CTR 0.7%、排名 12.2 —— 标题换成更贴搜索词的 "Types of Noise Barriers"）
UPDATE blog_posts SET
  seo_title_en = 'Types of Noise Barriers: Metal, Acrylic, Rail & Bridge',
  seo_description_en = 'Compare metal, transparent acrylic, highway, bridge, rail and enclosed noise barriers by cost index, insertion loss, dead load and how each one fails.',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'noise-barrier-types-comparison';

-- M-04：插入损失（排名 6.3、CTR 2.4% —— 主词 "noise barrier insertion loss" 前置）
UPDATE blog_posts SET
  seo_title_en = 'Noise Barrier Insertion Loss: Design Factors & Examples',
  seo_description_en = 'How barrier height, receiver position, ground reflection and base sealing set real insertion loss — with a worked example for highway and plant walls.',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'noise-barrier-insertion-loss-design';

COMMIT;
