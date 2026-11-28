-- 两件事：
-- 1) 产品交期：JSON-LD 的 Offer.deliveryLeadTime 之前全站写死 20 天，
--    而产品正文写的是 5-10 / 7-15 / 20-35 天不等。结构化数据对外承诺的交期
--    和页面上写的对不上，属于自相矛盾。抽出 lead_time_days 列按产品存。
-- 2) 图片 alt：7 张图的 alt 原先都是「产品名 - 1..7」，图片搜索拿不到任何
--    差异化信号。抽出 image_alts 列存 {locale: [alt...]}，与 images 同序。
--
-- 幂等：SQLite 没有 ADD COLUMN IF NOT EXISTS，重复执行时这两句会报
-- "duplicate column name"，sqlite3 CLI 默认报错后继续跑后面的语句，
-- 所以整份文件可以反复执行（列已存在 → 报错跳过 → UPDATE 照常覆盖）。

ALTER TABLE products ADD COLUMN lead_time_days TEXT DEFAULT '';
ALTER TABLE products ADD COLUMN image_alts TEXT DEFAULT '{}';

-- ── 交期（生产期，天；min-max，min 为标准规格、max 为定制规格）──
-- 口径来源逐款核对：description_en 的 Lead Time 行，无该行的取 FAQ 的 delivery 答案。
-- 只有「安装 2-3 天」这类描述的产品（metal-upright-noise-barrier）不填，回退 20 天。
UPDATE products SET lead_time_days='5-15'  WHERE slug='welded-wire-mesh-50mm';
UPDATE products SET lead_time_days='7-25'  WHERE slug='crimped-wire-mesh-10mm';
UPDATE products SET lead_time_days='7-25'  WHERE slug='cattle-fence-150mm';
UPDATE products SET lead_time_days='7-15'  WHERE slug='stadium-fence-50mm';
UPDATE products SET lead_time_days='5-15'  WHERE slug='isolation-fence-50mm';
UPDATE products SET lead_time_days='7-25'  WHERE slug='highway-guardrail-w-beam';
UPDATE products SET lead_time_days='15-40' WHERE slug='explosion-proof-guardrail';
-- 钢制 7-12 天、铝制 10-15 天
UPDATE products SET lead_time_days='7-15'  WHERE slug='concert-crowd-barrier';
UPDATE products SET lead_time_days='10-25' WHERE slug='stage-barrier-1.2m-aluminum';
UPDATE products SET lead_time_days='5-15'  WHERE slug='razor-barbed-wire-bto22';
UPDATE products SET lead_time_days='5-10'  WHERE slug='steel-barbed-wire-12x14';
UPDATE products SET lead_time_days='10-30' WHERE slug='active-slope-protection-net-dns50';
UPDATE products SET lead_time_days='15-40' WHERE slug='passive-slope-protection-barrier-gl100';
UPDATE products SET lead_time_days='7-25'  WHERE slug='hesco-bastion-blast-wall-1x1x1m';
UPDATE products SET lead_time_days='10-30' WHERE slug='blast-wall-panel-2x1x1m';
UPDATE products SET lead_time_days='5-20'  WHERE slug='galvanized-gabion-box-2x1x1m';
UPDATE products SET lead_time_days='5-20'  WHERE slug='reno-mattress-6x2x0.3m';
UPDATE products SET lead_time_days='7-25'  WHERE slug='pvc-coated-gabion-box-2x1x1m';
UPDATE products SET lead_time_days='7-25'  WHERE slug='reinforced-gabion-box-2x1x1m';
UPDATE products SET lead_time_days='10-20' WHERE slug='stainless-steel-rope-net-2mm-60mm';
UPDATE products SET lead_time_days='15-25' WHERE slug='zoo-stainless-rope-net-3mm-100mm';
UPDATE products SET lead_time_days='20-35' WHERE slug='heavy-duty-blast-barrier-2.5m';
UPDATE products SET lead_time_days='10-30' WHERE slug='highway-noise-barrier-3m';
UPDATE products SET lead_time_days='10-30' WHERE slug='equipment-noise-barrier-2.5m';
UPDATE products SET lead_time_days='10-30' WHERE slug='factory-noise-barrier-4m';
UPDATE products SET lead_time_days='5-20'  WHERE slug='hexagonal-wire-mesh-25mm';
UPDATE products SET lead_time_days='7-20'  WHERE slug='holland-wire-mesh-50mm';
UPDATE products SET lead_time_days='7-25'  WHERE slug='chain-link-fence-50mm';
UPDATE products SET lead_time_days='15-40' WHERE slug='rail-transit-noise-barrier';
UPDATE products SET lead_time_days='15-40' WHERE slug='bridge-noise-barrier';
UPDATE products SET lead_time_days='20-30' WHERE slug='anti-tank-wire-mesh-4mm';
UPDATE products SET lead_time_days='15-25' WHERE slug='anti-drone-wire-mesh-1-5mm';
UPDATE products SET lead_time_days='20'    WHERE slug='anti-climb-fence-358';
UPDATE products SET lead_time_days='20'    WHERE slug='double-wire-fence-868';
UPDATE products SET lead_time_days='25'    WHERE slug='security-fence-barbed-top';
UPDATE products SET lead_time_days='15-35' WHERE slug='fully-enclosed-noise-barrier';
UPDATE products SET lead_time_days='15-35' WHERE slug='metal-bent-curved-noise-barrier';
UPDATE products SET lead_time_days='15-35' WHERE slug='transparent-acrylic-glass-noise-barrier';
UPDATE products SET lead_time_days='20'    WHERE slug='temporary-fence-au-2100x2400';
UPDATE products SET lead_time_days='20'    WHERE slug='temporary-fence-us-6x10';

-- ── 舞台护栏 7 图逐图 alt ──
-- 顺序与 images 严格一致（见 2026-11-28-stage-barrier-images.sql）：
--   1 铝制单片 3/4 后侧 · 2 铝制双片 3/4 后侧 · 3 钢制现场排列
--   4 钢制单片 3/4 后侧棚拍 · 5 铝制双片后视正对 · 6 铝制单片后视正对
--   7 钢制单片正面全景
-- 四张铝制图都是安保侧视角（后斜撑 + 折叠站台），不是观众侧，
-- alt 必须如实写 rear / back，否则图片搜索点进来看到的和描述不符。
UPDATE products SET image_alts = '{
"en":[
"Aluminum stage barrier 1.2 × 1.0 m single panel, rear three-quarter view showing the fold-out step platform and rear braces",
"Two aluminum stage barrier panels 1.2 × 1.0 m joined by hook, rear three-quarter view with both step platforms extended",
"Steel crowd control barriers lined up in front of a concert stage, black powder-coated panels under stage truss lighting",
"Steel crowd barrier 1.1 × 2.0 m single panel, rear three-quarter studio view with step platform and folding base",
"Two aluminum stage barriers 1.2 m high seen squarely from the rear, fold-out platforms extended, anodized silver frame",
"Single aluminum stage barrier panel 1.2 × 1.0 m, rear elevation showing perforated back panel and step platform",
"Steel crowd control barrier 1.1 × 2.0 m front elevation, black powder-coated perforated panel in eight sections"
],
"zh":[
"铝制舞台护栏 1.2×1.0m 单片，后侧 3/4 视角，可见折叠站台与后斜撑",
"两片铝制舞台护栏 1.2×1.0m 挂钩拼接，后侧 3/4 视角，两片站台均展开",
"钢制人群控制护栏在演唱会舞台前排成一列，黑色喷涂面板，舞台桁架灯光背景",
"钢制演唱会护栏 1.1×2.0m 单片，后侧 3/4 棚拍，带站台与可折叠底框",
"两片 1.2m 高铝制舞台护栏后视正对，折叠站台展开，阳极氧化银框架",
"铝制舞台护栏 1.2×1.0m 单片后视，穿孔背板与站台结构",
"钢制人群控制护栏 1.1×2.0m 正面全景，黑色喷涂穿孔板分八格"
],
"vi":[
"Rào chắn sân khấu nhôm 1,2 × 1,0 m một tấm, góc sau 3/4 thấy bậc đứng gấp và thanh chống sau",
"Hai tấm rào chắn sân khấu nhôm 1,2 × 1,0 m ghép bằng móc, góc sau 3/4, cả hai bậc đứng đều mở",
"Rào chắn đám đông thép xếp thành hàng trước sân khấu ca nhạc, panel sơn đen dưới dàn đèn sân khấu",
"Rào chắn đám đông thép 1,1 × 2,0 m một tấm, góc sau 3/4 trong studio, có bậc đứng và đế gấp",
"Hai rào chắn sân khấu nhôm cao 1,2 m nhìn thẳng từ phía sau, bậc đứng mở, khung nhôm anode hóa bạc",
"Một tấm rào chắn sân khấu nhôm 1,2 × 1,0 m, mặt sau với panel đục lỗ và bậc đứng",
"Rào chắn đám đông thép 1,1 × 2,0 m mặt trước, panel đục lỗ sơn đen chia tám ô"
],
"th":[
"แผงรั้วกั้นเวทีอะลูมิเนียม 1.2 × 1.0 ม. หนึ่งแผง มุมด้านหลัง 3/4 เห็นขั้นบันไดพับและค้ำยันด้านหลัง",
"แผงรั้วกั้นเวทีอะลูมิเนียม 1.2 × 1.0 ม. สองแผงต่อด้วยตะขอ มุมด้านหลัง 3/4 ขั้นบันไดกางทั้งสองแผง",
"รั้วกั้นฝูงชนเหล็กเรียงเป็นแนวหน้าเวทีคอนเสิร์ต แผงสีดำเคลือบผงใต้ไฟโครงถักเวที",
"รั้วกั้นฝูงชนเหล็ก 1.1 × 2.0 ม. หนึ่งแผง มุมด้านหลัง 3/4 ถ่ายสตูดิโอ มีขั้นบันไดและฐานพับได้",
"รั้วกั้นเวทีอะลูมิเนียมสูง 1.2 ม. สองแผงมองตรงจากด้านหลัง ขั้นบันไดกาง กรอบอะลูมิเนียมอะโนไดซ์สีเงิน",
"แผงรั้วกั้นเวทีอะลูมิเนียม 1.2 × 1.0 ม. ด้านหลัง เห็นแผงเจาะรูและขั้นบันได",
"รั้วกั้นฝูงชนเหล็ก 1.1 × 2.0 ม. มุมมองด้านหน้า แผงเจาะรูสีดำเคลือบผงแบ่งแปดช่อง"
]}'
WHERE slug='concert-crowd-barrier';
