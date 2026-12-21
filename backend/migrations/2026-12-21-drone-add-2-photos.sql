-- anti-drone 商品图扩充：用户上传 2026-12-21 实拍 2 张（厂区上方网罩全景 / 车间展开特写）
-- 处理：裁白边圆角、1100px 长边、q78 progressive；alt 按实拍画面四语填写，顺序与 images 一致。
BEGIN IMMEDIATE;
UPDATE products SET
  images = '["/images/products/anti-drone-wire-mesh-1-5mm.jpg", "/images/products/anti-drone-wire-mesh-overhead-canopy.jpg", "/images/products/anti-drone-wire-mesh-hex-panel-detail.jpg"]',
  image_alts = '{"en": ["Overhead stainless steel anti-drone net tensioned between steel posts above a road, blocking low-altitude drone approach", "Hexagonal anti-drone net canopy stretched over an industrial yard, held up by steel lattice masts", "Close-up of the hexagonal drone mesh unrolled on the factory floor, showing the fine even weave"], "zh": ["架设于道路上方的不锈钢防无人机网，两侧钢立柱张拉，拦阻低空无人机接近", "工业厂区上方张拉的六边形防无人机网罩，钢格构栀杆支撑", "车间地面展开的六边形防无人机网特写，网孔细密均匀"], "vi": ["Lưới inox chống drone căng phía trên tuyến đường giữa hai hàng cột thép, chặn drone bay thấp", "Lưới chống drone căng phủ phía trên khu công nghiệp, đỡ bằng cột thép hai bên", "Ảnh cận lưới thép lục giác trải trên sàn nhà máy, mắt lưới đều đặn"], "th": ["ตาข่ายกั้นโดรนสแตนเลสขึงเหนือถนนระหว่างเสาเหล็กสองแถว กันโดรนเข้าใกล้ระดับต่ำ", "ตาข่ายกันโดรนขึงคลุมเหนือพื้นที่โรงงาน รองรับด้วยเสาเหล็กสองข้าง", "ตาข่ายลวดกันโดรน คลี่บนพื้นที่โรงงาน เส้นลวดเล็ก ช่องตาที่"]}',
  updated_at = '2026-12-21 19:30:00'
WHERE slug = 'anti-drone-wire-mesh-1-5mm' AND images = '["/images/products/anti-drone-wire-mesh-1-5mm.jpg"]';
COMMIT;
