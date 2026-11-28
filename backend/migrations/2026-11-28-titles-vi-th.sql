-- 产品标题与描述的 vi / th 对齐（2026-11-28）
--
-- 2026-11-28-product-titles-ctr.sql 只改了 en / zh，依据是当时 GSC 分语种 CTR
-- （th 4.9%、vi 2.6% 看着正常）。但那次改造的核心不是「修 CTR 低」，是补两件信息：
--   标题后半段给出一个具体差异点（丝径 / 锌层 / 能级 / 标准），
--   描述后半句给出「起价 + MOQ + 交期」。
-- 这两件信息在泰语、越南语页面同样缺——搜「รั้วสนามกีฬา 50 มม. — สนามกีฬา」
-- 的后半句是同义反复，等于没写差异点，只是还没跌到要修的程度。
--
-- 改法：主词一律原样保留（越南语 chain link 是 lưới B40，不是直译的 lưới mắt cáo，
-- 换词会直接掉排名），只换后半段与描述，参数与价格口径和 en / zh 完全一致。
-- 演唱会护栏的四语标题已在 2026-11-28-stage-barrier-steel-aluminum.sql 里改过，这里不重复。
--
-- 幂等：直接 SET 固定值。
-- 执行：sqlite3 inquiries.db < migrations/2026-11-28-titles-vi-th.sql

BEGIN;

-- 1) 球场围网：原 vi/th 后半句都是「运动场」，同义反复
UPDATE products SET
  seo_title_vi = 'Hàng rào sân vận động 50mm — Lưới 3.0mm, cao tới 6m',
  seo_title_th = 'รั้วสนามกีฬา 50 มม. — ลวด 3.0 มม. สูงถึง 6 ม.',
  seo_description_vi = 'Hàng rào lưới sân thể thao: lưới 3.0 mm, mắt 50 mm, kẽm ≥120 g/m², ASTM A392, cao 3–6 m. Từ 35 USD/m², MOQ 200 m², 7–15 ngày.',
  seo_description_th = 'รั้วลวดตาข่ายสนามกีฬา: ลวด 3.0 มม. ตา 50 มม. สังกะสี ≥120 ก./ตร.ม. ASTM A392 สูง 3–6 ม. เริ่ม 35 USD/ตร.ม. MOQ 200 ตร.ม. 7–15 วัน',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'stadium-fence-50mm';

-- 2) 刀片刺绳：原后半句是「卷 10 m」，卷长不是差异点，锌层才是
UPDATE products SET
  seo_title_vi = 'Dây thép gai dao BTO-22 — Đồng tâm, kẽm 120g/m²',
  seo_title_th = 'ลวดหนามใบมีด BTO-22 — สังกะสี 120 ก./ตร.ม.',
  seo_description_vi = 'Dây thép gai dao BTO-22: lưỡi và dây lõi ≥120 g/m² kẽm, YB/T 4361, đường kính cuộn 450–600 mm. Từ 12 USD/cuộn, MOQ 100 cuộn, 5–10 ngày FOB Thiên Tân.',
  seo_description_th = 'ลวดหนามใบมีด BTO-22: ใบมีดและลวดแกนสังกะสี ≥120 ก./ตร.ม. YB/T 4361 เส้นผ่านศูนย์กลางขด 450–600 มม. เริ่ม 12 USD/ขด MOQ 100 ขด 5–10 วัน FOB เทียนจิน',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'razor-barbed-wire-bto22';

-- 3) 菱形网：保留 lưới B40 / รั้วลวดตาข่าย 主词，补丝径
UPDATE products SET
  seo_title_vi = 'Hàng rào lưới B40 50mm — Mạ kẽm nhúng nóng, dây 2.5mm',
  seo_title_th = 'รั้วลวดตาข่าย 50 มม. — ชุบสังกะสีร้อน ลวด 2.5 มม.',
  seo_description_vi = 'Hàng rào lưới B40 50 mm: dây 2.5 mm, kẽm 60–120 g/m², EN 10223-3, cao 1.0–4.0 m. Từ 25 USD/cuộn, MOQ 50 cuộn, 7–15 ngày FOB Thiên Tân.',
  seo_description_th = 'รั้วลวดตาข่าย 50 มม.: ลวด 2.5 มม. สังกะสี 60–120 ก./ตร.ม. EN 10223-3 สูง 1.0–4.0 ม. เริ่ม 25 USD/ม้วน MOQ 50 ม้วน 7–15 วัน FOB เทียนจิน',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'chain-link-fence-50mm';

-- 4) HESCO：vi/th 原来把「force protection」直译过去（bảo vệ lực lượng / ป้องกันกำลังพล），
--    那是军方术语，采购搜的是 HESCO 本身 + 丝径
UPDATE products SET
  seo_title_vi = 'Tường chống nổ HESCO 1×1×1m — Lưới hàn 4.0mm',
  seo_title_th = 'กำแพงกันระเบิด HESCO 1×1×1 ม. — ลวดเชื่อม 4.0 มม.',
  seo_description_vi = 'Tường chống nổ HESCO 1×1×1 m: lưới hàn 4.0 mm, lót vải địa kỹ thuật, STANAG 2280 và MIL-STD-810. Từ 45 USD/cái, MOQ 100, 7–15 ngày, giao dạng phẳng.',
  seo_description_th = 'กำแพงกันระเบิด HESCO 1×1×1 ม.: ลวดเชื่อม 4.0 มม. บุด้วยผ้าธรณีเทคนิค STANAG 2280 และ MIL-STD-810 เริ่ม 45 USD/หน่วย MOQ 100 7–15 วัน ส่งแบบแบน',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'hesco-bastion-blast-wall-1x1x1m';

-- 5) 六角网：补丝径与锌层
UPDATE products SET
  seo_title_vi = 'Lưới lục giác 25mm — Dây 0.8mm, mạ kẽm ≥80g/m²',
  seo_title_th = 'ตาข่ายหกเหลี่ยม 25 มม. — ลวด 0.8 มม. สังกะสี ≥80 ก./ตร.ม.',
  seo_description_vi = 'Lưới lục giác 25 mm: dây 0.8 mm, mạ kẽm nhúng nóng ≥80 g/m², EN 10223-2, cuộn 1.0–2.0 m × 30 m. Từ 22 USD/cuộn, MOQ 50, 5–12 ngày.',
  seo_description_th = 'ตาข่ายหกเหลี่ยม 25 มม.: ลวด 0.8 มม. ชุบสังกะสีร้อน ≥80 ก./ตร.ม. EN 10223-2 ม้วน 1.0–2.0 ม. × 30 ม. เริ่ม 22 USD/ม้วน MOQ 50 5–12 วัน',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'hexagonal-wire-mesh-25mm';

-- 6) 被动拦石网：vi/th 原来写 "100 kJ"（带空格），与 en 口径一致改为 100kJ
UPDATE products SET
  seo_title_vi = 'Hàng rào chắn đá rơi 100kJ — GL-100, ETAG 027',
  seo_title_th = 'แนวกันหินร่วง 100kJ — GL-100, ETAG 027',
  seo_description_vi = 'Hàng rào chắn đá rơi thụ động GL-100: lưới vòng, cấp năng lượng 100 kJ, ETAG 027 và GB/T 31444. Từ 120 USD/mét dài, MOQ 200 m, FOB Thiên Tân.',
  seo_description_th = 'แนวกันหินร่วงแบบพาสซีฟ GL-100: ตาข่ายวงแหวน ระดับพลังงาน 100 kJ ETAG 027 และ GB/T 31444 เริ่ม 120 USD/เมตรยาว MOQ 200 ม. FOB เทียนจิน',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'passive-slope-protection-barrier-gl100';

COMMIT;
