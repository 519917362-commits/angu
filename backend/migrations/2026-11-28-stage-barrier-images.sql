-- 2026-11-28 舞台护栏实拍图上线（铝制 4 张 + 钢制棚拍 1 张）
--
-- 背景：`images` 原指向 /uploads/1782715707305-89961800.jpg 与
-- /uploads/1782715710141-505985425.jpg，这两个文件在服务器 public/uploads/ 下已不存在，
-- 线上产品页主图（LCP 元素）与缩略图全部 404。
--
-- 用户提供 4 张铝制实拍 + 1 张钢制棚拍，连同原有钢制现场图、钢制细节图组成 7 图画廊。
-- 顺序按「搜索意图优先」：H1 与 GSC 主词都是 aluminum，所以铝制排前两张，
-- 钢制现场图放第三张承接「同一产品两个材质」的说明。
UPDATE products
SET images = '["/images/products/stage-barrier-aluminum-1.2x1.0m.jpg","/images/products/stage-barrier-aluminum-1.2x1.0m-pair.jpg","/images/products/concert-crowd-barrier.jpg","/images/products/concert-crowd-barrier-steel-studio.jpg","/images/products/stage-barrier-aluminum-1.2x1.0m-pair-front.jpg","/images/products/stage-barrier-aluminum-1.2x1.0m-front.jpg","/images/products/concert-crowd-barrier-detail.jpg"]',
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'concert-crowd-barrier';

-- 已下线的铝制独立 SKU 也指向失图，顺手换成同款铝制图，
-- 避免将来误恢复时又是一片 404（该行仍为 draft + 301，不会渲染）。
UPDATE products
SET images = '["/images/products/stage-barrier-aluminum-1.2x1.0m.jpg","/images/products/stage-barrier-aluminum-1.2x1.0m-pair.jpg"]',
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'stage-barrier-1.2m-aluminum';
