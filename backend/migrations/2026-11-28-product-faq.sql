-- 产品 FAQ 补全（2026-11-28）
--
-- 30 款产品里 19 款有 FAQ，4 款主力是空数组：菱形网、刀片刺绳、演唱会护栏、被动拦石网。
-- 这 4 款恰好是 GSC 里有曝光却 0 点击的页面。
--
-- 每条答案只用产品表里已有的事实：price / moq / specifications（交期、装柜量、标准、结构参数），
-- 不写没有依据的承诺。同时用于页面的 FAQPage 结构化数据。
--
-- 幂等：直接 SET，重复执行结果相同。
-- 执行：sqlite3 inquiries.db < migrations/2026-11-28-product-faq.sql

BEGIN;

-- chain-link-fence-50mm
UPDATE products SET
  faq_en = '[{"q": "What is the MOQ and the price per roll?", "a": "MOQ is 50 rolls. The listed price is USD 25 per roll, FOB Tianjin, for 2.5 mm wire and ≥60 g/m² zinc; rolls come in 10, 15, 20 and 25 m, so the price is quoted per roll length. Heavy zinc (≥120 g/m²) and heights above 2.4 m are quoted per order."}, {"q": "How long is production, and how much fits in one container?", "a": "7–15 days for standard specifications. About 2,000 m² loads a 40HQ, packed 25 m per roll in HDPE film."}, {"q": "Which standard does the mesh meet?", "a": "EN 10223-3 and ASTM A392, with ISO 9001 and CE. Mill test certificates carrying the actual wire tensile strength and zinc weight ship with every order — the two numbers that decide how long the fence lasts."}, {"q": "60 g/m² or 120 g/m² zinc — which one do I need?", "a": "60 g/m² is the standard class and gives 15–20 years inland. Specify 120 g/m² anywhere the fence sees salt spray, SO₂ or fertilizer dust; the coating, not the wire, is what fails first in those sites."}]',
  faq_zh = '[{"q": "起订量和每卷价格是多少？", "a": "起订 50 卷。2.5 mm 丝径、锌层 ≥60 g/m² 的规格挂牌价 25 美元/卷，天津港交货；卷长分 10、15、20、25 m 四档，价格按卷长核算。重镀锌（≥120 g/m²）与 2.4 m 以上高度按单报价。"}, {"q": "生产周期多久？一个柜能装多少？", "a": "标准规格 7–15 天。40HQ 约装 2,000 m²，HDPE 膜包装，每卷 25 m。"}, {"q": "网面符合什么标准？", "a": "EN 10223-3 与 ASTM A392，工厂持 ISO 9001 与 CE。每批随货提供材质单，含实测丝径抗拉强度与锌层重量——这两个数字才决定围栏能用多久。"}, {"q": "锌层选 60 还是 120 g/m²？", "a": "60 g/m² 是标准档，内陆环境可用 15–20 年。海边、有二氧化硫或化肥粉尘的场地应指定 120 g/m²：这类环境先失效的是镀层，不是钢丝。"}]',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'chain-link-fence-50mm';

-- razor-barbed-wire-bto22
UPDATE products SET
  faq_en = '[{"q": "What is the MOQ and the price per coil?", "a": "MOQ is 100 coils. BTO-22 in a 450 mm coil, 7–15 m per coil, lists at USD 12 per coil FOB Tianjin, blade and core both ≥120 g/m² zinc."}, {"q": "How fast can it ship, and how many coils fit a container?", "a": "5–10 days for standard BTO-22. About 2,000 coils load a 40HQ; coils are compressed and strapped, so the container carries wound length rather than air."}, {"q": "Which standard applies, and what is tested?", "a": "YB/T 4361. The figure that matters in service is zinc mass on both the blade and the core wire — ≥120 g/m² here. A coil with bright blades and a lightly coated core rusts from the inside out."}, {"q": "Can coil diameter and clip spacing be changed?", "a": "Yes. 450 mm expanded is the standard coil; diameter and clips per loop (3–5 standard) are set to suit wall-top brackets or ground deployment. Non-standard coils are made to order, so add 3–5 days."}]',
  faq_zh = '[{"q": "起订量和每卷价格是多少？", "a": "起订 100 卷。BTO-22、450 mm 圈径、每卷 7–15 m，挂牌价 12 美元/卷，天津港交货，刀片与芯线锌层均 ≥120 g/m²。"}, {"q": "交期多久？一个柜装多少卷？", "a": "标准 BTO-22 为 5–10 天。40HQ 约装 2,000 卷；卷材压紧打包，装的是实打实的长度，不是空气。"}, {"q": "执行什么标准？该看哪个检测项？", "a": "YB/T 4361。真正决定寿命的是刀片与芯线两处的锌层重量，本款均 ≥120 g/m²。刀片发亮、芯线镀层偏薄的货，是从里往外锈的。"}, {"q": "圈径和卡扣间距能改吗？", "a": "可以。标准为 450 mm 展开圈径，圈径与每圈卡扣数（常规 3–5 个）按墙顶支架或地面布防配置。非标圈径需排产，交期加 3–5 天。"}]',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'razor-barbed-wire-bto22';

-- concert-crowd-barrier
UPDATE products SET
  faq_en = '[{"q": "What is the MOQ and the price per panel?", "a": "MOQ is 50 panels. The 1.1 × 2.0 m steel panel lists at USD 35, FOB Tianjin, powder-coated over a galvanized layer."}, {"q": "How is a 300 kg/m rating actually achieved?", "a": "300 kg/m is the horizontal crowd load the panel is rated for. The 40×40×2.0 mm frame carries it, and the hook-and-loop interlock passes load along the run, so a line of barriers shares the push instead of one panel taking it alone."}, {"q": "How fast does it ship, and how many panels per container?", "a": "7–12 days. About 430 panels load a 40HQ, stacked 10 high and steel strapped."}, {"q": "Can two people move and store it without equipment?", "a": "Yes. Each panel is about 25 kg with folding feet, stacks 10 high, and needs no tools to interlock — which is why the same stock works for a one-day event and a week-long festival."}]',
  faq_zh = '[{"q": "起订量和每片价格是多少？", "a": "起订 50 片。1.1 × 2.0 m 钢制单片挂牌价 35 美元，天津港交货，镀锌底层加静电喷涂。"}, {"q": "300 kg/m 的承压是怎么做到的？", "a": "300 kg/m 是单片可承受的人群水平推力。40×40×2.0 mm 方管框架承力，钩环式互锁把力沿整排传递——一排护栏共同受力，而不是让某一片单独顶住。"}, {"q": "交期多久？一个柜装多少片？", "a": "7–12 天。40HQ 约装 430 片，10 片一摞、钢带捆扎。"}, {"q": "两个人不用工具能搬动和存放吗？", "a": "可以。单片约 25 kg，带折叠脚，可叠 10 层，互锁不需要工具——所以同一批货既能应付一天的活动，也能撑一周的音乐节。"}]',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'concert-crowd-barrier';

-- passive-slope-protection-barrier-gl100
UPDATE products SET
  faq_en = '[{"q": "What is the MOQ and how is the barrier priced?", "a": "MOQ is 200 linear metres. Standard systems list from USD 120 per linear metre, FOB Tianjin; 3 m, 4 m and 5 m heights are quoted per order. A 40HQ carries about 90 m (three systems) in knock-down crates."}, {"q": "What does the 100 kJ class actually mean?", "a": "It is the impact energy the whole system is designed to absorb per event under ETAG 027. Net, posts and brake element are sized together for that figure — a 100 kJ net on heavier posts is not a 100 kJ barrier."}, {"q": "How long is delivery?", "a": "15–25 days. Posts, ring net, brake elements and anchors ship as a matched kit; partial shipments are the usual cause of a site that cannot close the slope on schedule."}, {"q": "What foundation and anchors are required?", "a": "Concrete 600 × 600 × 600 mm at 10 m post spacing, with 16 mm anchor rope set 5–8 m deep, HEA 140/160 posts, and compression-tube brake elements. Final spacing is set by the rockfall trajectory study, not by the catalogue."}]',
  faq_zh = '[{"q": "起订量和计价方式？", "a": "起订 200 延米。标准系统 120 美元/延米起，天津港交货；3 m、4 m、5 m 高度按单报价。40HQ 约装 90 m（三套），钢架木箱散件发运。"}, {"q": "100 kJ 能级到底指什么？", "a": "指整套系统按 ETAG 027 单次拦截可吸收的冲击能量。网、立柱、制动件是按这个数值配套设计的——把 100 kJ 的网挂在更粗的柱子上，并不等于 100 kJ 的系统。"}, {"q": "交期多久？", "a": "15–25 天。立柱、环形网、制动件与锚索按配套清单发运；分批到货是工地没法按期封坡的最常见原因。"}, {"q": "基础和锚固要求是什么？", "a": "立柱间距 10 m，混凝土基础 600 × 600 × 600 mm，16 mm 锚索入岩 5–8 m，立柱 HEA 140/160，配压缩管制动件。最终间距由落石轨迹计算确定，不套样本。"}]',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'passive-slope-protection-barrier-gl100';

COMMIT;
