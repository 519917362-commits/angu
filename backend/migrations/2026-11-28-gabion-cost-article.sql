-- 石笼成本文章口径校准（2026-11-28）
--
-- 背景：这篇文章是 GSC 里唯一被验证有需求的词簇着陆页
-- （gabion wall cost 8 个变体约 90 次曝光、排名 7–59），
-- 但正文三处价格口径互相打架，也和产品页挂牌价对不上：
--   1. 「网箱只占竣工价 15–25%」与区域表算不出来（表里网箱 12–35/m³，
--      对照 55–180/m³ 的总价，实际是 15–45%）；
--   2. 「网面 6–11 美元/m²」只覆盖重型配置，标准 2.7mm/240g 在 4 美元出头，
--      与产品页 2×1×1m 挂牌 45 美元（=4.09 美元/m²）冲突；
--   3. FAQ 里「20 m³ 墙的网箱 250–420 美元」= 2.3–3.8 美元/m²，
--      比自述的最低价还低，属早期草稿残留。
-- 本次只改口径，不改结论与结构；价格区间一律加宽到能覆盖标准与重型两档。
--
-- 4. 网箱占比与产品页对齐：15–45% → 13–41%
--    产品页「每立方米成品墙成本」区块由挂牌价动态算占比：
--    $22.5/m³ ÷ 55–180/m³ = 13–41%。文章写 15–45% 时两页对不上，
--    而 13–41% 恰好是这两张表能直接算出来的数。
--
-- 幂等：REPLACE 找不到旧串时为空操作，可重复执行。
-- 执行：cd backend && node -e "const{DatabaseSync}=require('node:sqlite');const db=new DatabaseSync('inquiries.db');db.exec(require('fs').readFileSync('migrations/2026-11-28-gabion-cost-article.sql','utf8'));console.log('ok')"

BEGIN;

-- 1) 网箱占竣工价比例 + 网面单价区间：15–25% → 15–45%，6–11 → 4–11
UPDATE blog_posts SET
  content_en = REPLACE(content_en,
    '**USD 6–11 per square metre of mesh**, or roughly 15–25% of the finished wall cost.',
    '**USD 4–11 per square metre of mesh**, or roughly 15–45% of the finished wall cost — lowest in high-cost markets, highest where stone and labour are cheap.'),
  content_zh = REPLACE(content_zh,
    '只占成品墙造价的 15–25%——热镀锌石笼网箱出厂价约 **6–11 美元/m² 网面**。',
    '只占成品墙造价的 15–45%——高造价市场偏低、低造价市场偏高；热镀锌石笼网箱出厂价约 **4–11 美元/m² 网面**。'),
  content_vi = REPLACE(content_vi,
    '**6–11 USD mỗi mét vuông lưới**, tức khoảng 15–25% chi phí bức tường hoàn thiện.',
    '**4–11 USD mỗi mét vuông lưới**, tức khoảng 15–45% chi phí bức tường hoàn thiện — thấp nhất ở thị trường chi phí cao, cao nhất nơi đá và nhân công rẻ.'),
  content_th = REPLACE(content_th,
    '**6–11 USD ต่อตารางเมตรของตาข่าย** หรือราว 15–25% ของต้นทุนกำแพงสำเร็จ',
    '**4–11 USD ต่อตารางเมตรของตาข่าย** หรือราว 15–45% ของต้นทุนกำแพงสำเร็จ — ต่ำสุดในตลาดที่ต้นทุนสูง สูงสุดที่ที่หินและค่าแรงถูก'),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'gabion-retaining-wall-cost-2026';

-- 2) 出厂价表：写明区间覆盖标准到重型两档，最低值即标准配置
UPDATE blog_posts SET
  content_en = REPLACE(content_en,
    '2.7 mm wire, packed flat for container loading.',
    '2.7–3.4 mm wire and 240–275 g/m² zinc, packed flat for container loading; the bottom of each range is the standard 2.7 mm / 240 g/m² build.'),
  content_zh = REPLACE(content_zh,
    '2.7 mm 丝、压扁打包便于集装箱装载。',
    '2.7–3.4 mm 丝、240–275 g/m² 锌层，压扁打包便于集装箱装载；每条区间的最低值即标准 2.7 mm / 240 g/m² 配置。'),
  content_vi = REPLACE(content_vi,
    'dây 2,7 mm, đóng gói dạng dẹt để xếp container.',
    'dây 2,7–3,4 mm và kẽm 240–275 g/m², đóng gói dạng dẹt để xếp container; đáy mỗi dải là cấu hình tiêu chuẩn 2,7 mm / 240 g/m².'),
  content_th = REPLACE(content_th,
    'ลวด 2.7 mm บรรจุแบบแบนเพื่อลงตู้คอนเทนเนอร์',
    'ลวด 2.7–3.4 mm และสังกะสี 240–275 g/m² บรรจุแบบแบนเพื่อลงตู้คอนเทนเนอร์ ค่าล่างของแต่ละช่วงคือสเปคมาตรฐาน 2.7 mm / 240 g/m²'),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'gabion-retaining-wall-cost-2026';

-- 3) FAQ：20 m³ 墙的网箱价按挂牌价口径（110 m² × 4.1–5.6 = 450–620）
UPDATE blog_posts SET
  content_en = REPLACE(content_en,
    'The boxes alone, delivered FOB China, run about USD 250–420 for that wall',
    'The boxes alone, at our current listed price, run about USD 450–620 for that wall'),
  content_zh = REPLACE(content_zh,
    '同一面墙的网箱 FOB 中国约 250–420 美元',
    '同一面墙的网箱按当前挂牌价约 450–620 美元'),
  content_vi = REPLACE(content_vi,
    'Riêng các hộp, giao FOB Trung Quốc, khoảng 250–420 USD',
    'Riêng các hộp, theo giá niêm yết hiện tại, khoảng 450–620 USD'),
  content_th = REPLACE(content_th,
    'เฉพาะกล่องที่ส่ง FOB จีนอยู่ที่ราว 250–420 USD',
    'เฉพาะกล่องตามราคาป้ายปัจจุบันอยู่ที่ราว 450–620 USD'),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'gabion-retaining-wall-cost-2026';

UPDATE blog_posts SET
  content_en = REPLACE(content_en, 'roughly 15–45% of the finished wall cost', 'roughly 13–41% of the finished wall cost'),
  content_zh = REPLACE(content_zh, '只占成品墙造价的 15–45%', '只占成品墙造价的 13–41%'),
  content_vi = REPLACE(content_vi, 'tức khoảng 15–45% chi phí', 'tức khoảng 13–41% chi phí'),
  content_th = REPLACE(content_th, 'หรือราว 15–45% ของต้นทุน', 'หรือราว 13–41% ของต้นทุน'),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'gabion-retaining-wall-cost-2026';

COMMIT;
