-- 2026-12-01 P0 产品图替换：4 款产品的渲染图 / 宣传合成图换成工厂实拍
--
-- 背景：这 4 款的现有图分别是 3D 渲染（石笼箱、雷诺护垫、Hesco）和带英文
-- 宣传文案的合成图（刀片刺绳），是产品页首图，采购第一眼看到的就是它们。
-- 客户 2026-12-01 提供的 13 张实拍，压缩后入库 12 张。
--
-- 服务器 sqlite3 3.26 不支持 json_set 数组子路径，images / image_alts 整段重写。
-- 图片顺序即图库顺序，第一张是主图（列表页缩略图也用它）。

-- ── 1. 刀片刺绳 BTO-22（原为宣传合成图）──────────────────────────
UPDATE products SET
  images = '["/images/products/razor-barbed-wire-bto22-coils.jpg"]',
  image_alts = '{
    "en": ["Two coils of BTO-22 concertina razor wire, galvanized steel blade strip on a white background"],
    "zh": ["两卷 BTO-22 螺旋刀片刺绳，热镀锌钢带，白底棚拍"],
    "vi": ["Hai cuộn dây thép gai dao cạo BTO-22 xoắn ốc, dải thép mạ kẽm, nền trắng"],
    "th": ["ลวดหนามใบมีด BTO-22 สองม้วนแบบเกลียว แถบเหล็กชุบสังกะสี พื้นหลังสีขาว"]
  }',
  updated_at = datetime('now')
WHERE slug = 'razor-barbed-wire-bto22';

-- ── 2. 热镀锌石笼箱 2×1×1m（原首图为 3D 渲染空箱）────────────────
-- 主图用「装石堆叠」（列表页缩略图看得出是石笼），再补空箱结构与挡墙现场
UPDATE products SET
  images = '[
    "/images/products/galvanized-gabion-box-2x1x1m-filled.jpg",
    "/images/products/galvanized-gabion-box-2x1x1m-empty.jpg",
    "/images/products/galvanized-gabion-box-2x1x1m-wall.jpg"
  ]',
  image_alts = '{
    "en": [
      "Galvanized gabion boxes filled with quarry stone and stacked into a retaining wall, double-twist mesh under load",
      "Empty 2 × 1 × 1 m galvanized gabion box on a workshop floor, hexagonal double-twist mesh with internal diaphragms and edge wire",
      "Gabion retaining wall under construction, filled boxes in place with loose stone stacked alongside"
    ],
    "zh": [
      "装满块石并堆叠成挡墙的热镀锌石笼箱，受力状态下的双绞网面",
      "车间地面上的 2×1×1m 空石笼网箱，六角双绞网面、内部分格隔板与边框钢丝",
      "施工中的石笼挡墙，填石箱体已就位，旁边堆放待填块石"
    ],
    "vi": [
      "Hộp rọ đá mạ kẽm đổ đầy đá và xếp thành tường chắn, lưới xoắn đôi chịu lực",
      "Hộp rọ đá mạ kẽm 2 × 1 × 1 m rỗng trên nền xưởng, lưới lục giác xoắn đôi có vách ngăn và dây viền",
      "Tường chắn rọ đá đang thi công, các hộp đã đổ đá tại vị trí, đá rời xếp bên cạnh"
    ],
    "th": [
      "กล่อง Gabion ชุบสังกะสีบรรจุหินและเรียงเป็นกำแพงกันดิน ตาข่ายบิดคู่รับน้ำหนัก",
      "กล่อง Gabion ชุบสังกะสี 2 × 1 × 1 ม. เปล่าบนพื้นโรงงาน ตาข่ายหกเหลี่ยมบิดคู่มีผนังกั้นและลวดขอบ",
      "กำแพงกันดิน Gabion ระหว่างก่อสร้าง กล่องที่ใส่หินแล้วเข้าที่ พร้อมกองหินข้างๆ"
    ]
  }',
  updated_at = datetime('now')
WHERE slug = 'galvanized-gabion-box-2x1x1m';

-- ── 3. 雷诺护垫 6×2×0.3m（原为 3D 渲染空箱，唯一一张）────────────
UPDATE products SET
  images = '[
    "/images/products/reno-mattress-6x2x0.3m-empty.jpg",
    "/images/products/reno-mattress-6x2x0.3m-stepped.jpg",
    "/images/products/reno-mattress-6x2x0.3m-slope.jpg",
    "/images/products/reno-mattress-6x2x0.3m-channel.jpg"
  ]',
  image_alts = '{
    "en": [
      "Empty 6 × 2 × 0.3 m reno mattress laid flat on a workshop floor, double-twist hexagonal mesh with internal diaphragms",
      "Reno mattresses laid in stepped tiers on a slope, empty cells in the foreground awaiting stone fill",
      "Completed reno mattress slope protection, stone-filled cells covering the embankment",
      "Reno mattress revetment along a channel bank, stone-filled mattresses extending in rows"
    ],
    "zh": [
      "车间地面平铺展开的 6×2×0.3m 空雷诺护垫，双绞六角网面与内部分格隔板",
      "坡面上阶梯式铺设的雷诺护垫，前景为待填石的空箱",
      "完工的雷诺护垫护坡，填石后的护垫铺满坡面",
      "河道岸坡的雷诺护垫护砌，填石护垫成排延伸"
    ],
    "vi": [
      "Nệm đá Reno 6 × 2 × 0,3 m rỗng trải phẳng trên nền xưởng, lưới lục giác xoắn đôi có vách ngăn",
      "Nệm đá Reno trải theo bậc thang trên mái dốc, phía trước là các ô rỗng chờ đổ đá",
      "Mái dốc gia cố bằng nệm đá Reno đã hoàn thiện, các ô đổ đá phủ kín bờ dốc",
      "Kè bờ kênh bằng nệm đá Reno, các nệm đổ đá kéo dài thành hàng"
    ],
    "th": [
      "เบาะหินรีโน 6 × 2 × 0.3 ม. เปล่าวางแบนบนพื้นโรงงาน ตาข่ายหกเหลี่ยมบิดคู่มีผนังกั้น",
      "เบาะหินรีโนวางเป็นขั้นบันไดบนลาดชัน ด้านหน้าเป็นช่องว่างรอใส่หิน",
      "ลาดชันที่บุด้วยเบาะหินรีโนเสร็จแล้ว ช่องที่ใส่หินเต็มปกคลุมตลิ่ง",
      "ตลิ่งคลองที่บุด้วยเบาะหินรีโน แผ่นที่ใส่หินเรียงต่อกันเป็นแถว"
    ]
  }',
  updated_at = datetime('now')
WHERE slug = 'reno-mattress-6x2x0.3m';

-- ── 4. Hesco 防爆墙 1×1×1m（原为 3D 渲染，唯一一张）──────────────
UPDATE products SET
  images = '[
    "/images/products/hesco-bastion-blast-wall-1x1x1m-unit.jpg",
    "/images/products/hesco-bastion-blast-wall-1x1x1m-row.jpg",
    "/images/products/hesco-bastion-blast-wall-1x1x1m-filled.jpg",
    "/images/products/hesco-bastion-blast-wall-1x1x1m-folded.jpg"
  ]',
  image_alts = '{
    "en": [
      "Single Hesco bastion unit in a workshop, welded mesh frame with geotextile liner, spiral joints visible",
      "Row of empty Hesco bastion units in a factory, geotextile liners fitted and ready for filling",
      "Hesco bastion wall filled with sand on site, units joined into a continuous barrier",
      "Hesco bastion units folded flat and bundled with strapping, shipping configuration"
    ],
    "zh": [
      "车间内单个 Hesco 防爆墙单元，焊接网框配土工布内衬，可见螺旋连接件",
      "工厂内一排空 Hesco 防爆墙单元，已装土工布内衬，等待填充",
      "现场填沙后的 Hesco 防爆墙，单元连成一道连续屏障",
      "折叠成平板并用打包带捆扎的 Hesco 防爆墙单元，运输状态"
    ],
    "vi": [
      "Một đơn vị Hesco bastion trong xưởng, khung lưới hàn có vải địa kỹ thuật, thấy mối nối xoắn ốc",
      "Hàng đơn vị Hesco bastion rỗng trong nhà máy, đã lắp vải địa kỹ thuật, chờ đổ đầy",
      "Tường Hesco bastion đổ đầy cát tại công trường, các đơn vị nối thành hàng rào liên tục",
      "Đơn vị Hesco bastion gấp phẳng và buộc dây đai, trạng thái vận chuyển"
    ],
    "th": [
      "หน่วย Hesco bastion เดียวในโรงงาน กรอบตาข่ายเชื่อมมีแผ่นจีโอเทกซ์ไทล์ เห็นข้อต่อเกลียว",
      "แถวหน่วย Hesco bastion เปล่าในโรงงาน ติดตั้งแผ่นจีโอเทกซ์ไทล์แล้วพร้อมเติม",
      "กำแพง Hesco bastion ที่เติมทรายแล้วหน้างาน หน่วยต่อกันเป็นแนวป้องกันต่อเนื่อง",
      "หน่วย Hesco bastion พับแบนและมัดด้วยสายรัด สภาพพร้อมขนส่ง"
    ]
  }',
  updated_at = datetime('now')
WHERE slug = 'hesco-bastion-blast-wall-1x1x1m';

-- ── 校验 ──────────────────────────────────────────────────────
-- 期望：4 行，images 张数分别 1 / 3 / 4 / 4
SELECT slug,
       json_array_length(images) AS n_img,
       json_array_length(json_extract(image_alts, '$.en')) AS n_alt_en,
       json_array_length(json_extract(image_alts, '$.zh')) AS n_alt_zh
FROM products
WHERE slug IN (
  'razor-barbed-wire-bto22',
  'galvanized-gabion-box-2x1x1m',
  'reno-mattress-6x2x0.3m',
  'hesco-bastion-blast-wall-1x1x1m'
)
ORDER BY slug;
