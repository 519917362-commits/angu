/**
 * /{locale}/solutions 行业方案数据（2026-12-03 整改版）
 *
 * 整改原则：
 * - 删掉旧版「行业挑战」里无法举证的统计数字（1 亿居民、15% 矿难、40% 洪灾、
 *   1.8 万截肢……）与未取证的性能宣称（60% 工时、30% 成本、50kg TNT、ASTM F2656、
 *   EN 12600、25/50 年寿命等）；
 * - 删掉「工程勘察 / 现场安装 / 季度巡检」这类 FOB 制造商并不提供的服务描述；
 * - 推荐产品只用在架 SKU，表格里的 MOQ / FOB 参考价 / 交期全部从目录实时读取，
 *   这里不写任何价格数字；
 * - 「选型要点」里出现的参数（插入损失、风荷载、能级、镀锌量、高度）都来自
 *   对应产品 DB 的 specifications_en，改产品参数时要同步核对这里。
 */

export type L4 = { en: string; zh: string; vi: string; th: string };
export type L4List = { en: string[]; zh: string[]; vi: string[]; th: string[] };

export interface Solution {
  slug: string;
  image: string;
  title: L4;
  description: L4;
  /** 询价前需要确认的选型要点（买家视角的检查清单） */
  checks: L4List;
  productSlugs: string[];
  /** 品类入口（走 categoryHref，自动处理有落地页的品类） */
  categorySlug: string;
  /** 相关技术文章 slug */
  guideSlug: string;
}

export const SOLUTIONS: Solution[] = [
  {
    slug: 'construction-engineering',
    image: '/images/products/welded-wire-mesh.jpg',
    title: { en: 'Construction & Civil Engineering', zh: '建筑与土木工程', vi: 'Xây Dựng & Dân Dụng', th: 'การก่อสร้างและวิศวกรรมโยธา' },
    description: {
      en: 'Welded wire mesh panels, gabion retaining walls and temporary site fencing supplied FOB Tianjin for building and civil works.',
      zh: '建筑与土木工程用电焊网片、石笼挡土墙与工地临时围栏，天津港 FOB 供货。',
      vi: 'Tấm lưới thép hàn, tường rọ đá chắn đất và hàng rào tạm công trường, giao FOB Thiên Tân cho công trình xây dựng và dân dụng.',
      th: 'แผงตะแกรงเหล็กเชื่อม กำแพงกันดินเกเบี้ยน และรั้วชั่วคราวไซต์ก่อสร้าง ส่งมอบแบบ FOB เทียนจินสำหรับงานก่อสร้างและโยธา',
    },
    checks: {
      en: ['Wire diameter, aperture and panel size required by the drawing', 'Wall height, fill stone size and whether the site is wet or tidal (galvanized or PVC-coated gabion)', 'Temporary fence standard for the destination market (Australian 2100 × 2400 mm or North American 6 × 10 ft)'],
      zh: ['图纸要求的丝径、网孔与网片尺寸', '挡墙高度、填石粒径，以及场地是否潮湿或受潮汐影响（决定选热镀锌还是包塑石笼）', '目的市场的临时围栏规格（澳标 2100 × 2400 mm 或北美 6 × 10 ft）'],
      vi: ['Đường kính dây, mắt lưới và kích thước tấm theo bản vẽ', 'Chiều cao tường, cỡ đá chèn và công trường có ẩm hoặc ngập triều không (rọ mạ kẽm hay bọc PVC)', 'Tiêu chuẩn hàng rào tạm theo thị trường (Úc 2100 × 2400 mm hoặc Bắc Mỹ 6 × 10 ft)'],
      th: ['ขนาดลวด ช่องตา และขนาดแผงตามแบบ', 'ความสูงกำแพง ขนาดหินบรรจุ และพื้นที่เปียกหรือมีน้ำขึ้นลงหรือไม่ (เกเบี้ยนชุบสังกะสีหรือเคลือบ PVC)', 'มาตรฐานรั้วชั่วคราวของตลาดปลายทาง (ออสเตรเลีย 2100 × 2400 มม. หรืออเมริกาเหนือ 6 × 10 ฟุต)'],
    },
    productSlugs: ['welded-wire-mesh-50mm', 'galvanized-gabion-box-2x1x1m', 'temporary-fence-au-2100x2400', 'temporary-fence-us-6x10'],
    categorySlug: 'wire-mesh',
    guideSlug: 'gabion-retaining-wall-cost-2026',
  },
  {
    slug: 'highway-railway',
    image: '/images/products/highway-noise-barrier.jpg',
    title: { en: 'Highway & Railway Infrastructure', zh: '公路与铁路基建', vi: 'Hạ Tầng Đường Cao Tốc & Đường Sắt', th: 'โครงสร้างพื้นฐานทางหลวงและทางรถไฟ' },
    description: {
      en: 'Highway, bridge and rail noise barriers — absorptive metal and transparent panels — plus passive rockfall barriers for cut slopes along transport corridors.',
      zh: '公路、桥梁与轨道交通声屏障（吸声金属板与透明板），以及交通沿线挖方边坡的被动落石防护网。',
      vi: 'Tấm chắn ồn cho cao tốc, cầu và đường sắt — tấm kim loại hút âm và tấm trong suốt — cùng hàng rào chống đá rơi thụ động cho taluy dọc tuyến giao thông.',
      th: 'แผงกั้นเสียงสำหรับทางหลวง สะพาน และระบบราง ทั้งแผงโลหะดูดซับเสียงและแผงโปร่งใส พร้อมแนวกั้นหินร่วงแบบพาสซีฟสำหรับลาดตัดตามแนวเส้นทางคมนาคม',
    },
    checks: {
      en: ['Target insertion loss and receiver position (catalog panels: 10–25 dB(A) depending on model)', 'Barrier height, post spacing and design wind load (0.8–2.0 kPa across our models)', 'Bridge or viaduct mounting: vibration isolation and whether transparent sections are needed'],
      zh: ['目标插入损失与受声点位置（目录款 10–25 dB(A)，视型号而定）', '屏障高度、立柱间距与设计风荷载（各型号 0.8–2.0 kPa）', '桥梁或高架安装：减振隔离与是否需要透明段'],
      vi: ['Tổn thất chèn mục tiêu và vị trí điểm nhận âm (tấm trong danh mục: 10–25 dB(A) tùy mẫu)', 'Chiều cao tường, khoảng cách trụ và tải trọng gió thiết kế (0,8–2,0 kPa tùy mẫu)', 'Lắp trên cầu hoặc cầu cạn: cách ly rung và có cần đoạn trong suốt không'],
      th: ['ค่าลดเสียงแทรกเป้าหมายและตำแหน่งผู้รับเสียง (แผงในแคตตาล็อก 10–25 dB(A) ตามรุ่น)', 'ความสูงแผง ระยะเสา และแรงลมออกแบบ (0.8–2.0 kPa ตามรุ่น)', 'การติดตั้งบนสะพานหรือทางยกระดับ: การแยกแรงสั่นสะเทือนและความจำเป็นของช่วงโปร่งใส'],
    },
    productSlugs: ['highway-noise-barrier-3m', 'bridge-noise-barrier', 'rail-transit-noise-barrier', 'transparent-acrylic-glass-noise-barrier', 'passive-slope-protection-barrier-gl100'],
    categorySlug: 'noise-barrier',
    guideSlug: 'noise-barrier-insertion-loss-design',
  },
  {
    slug: 'mining-slope-safety',
    image: '/images/products/passive-barrier.jpg',
    title: { en: 'Mining & Slope Safety Systems', zh: '矿山与边坡安全系统', vi: 'Hệ Thống An Toàn Mỏ & Taluy', th: 'ระบบความปลอดภัยเหมืองแร่และไหล่เขา' },
    description: {
      en: 'Active high-tensile slope mesh, passive ring-net rockfall barriers and gabion walls for quarries, open-pit benches and road cuts.',
      zh: '主动式高强度边坡防护网、被动环形网落石屏障与石笼挡墙，用于采石场、露天矿台阶与道路挖方边坡。',
      vi: 'Lưới bảo vệ mái dốc chủ động cường độ cao, hàng rào lưới vòng chống đá rơi thụ động và tường rọ đá cho mỏ đá, tầng khai thác lộ thiên và taluy đường.',
      th: 'ตาข่ายป้องกันลาดชันแบบแอคทีฟลวดแรงดึงสูง แนวกั้นหินร่วงตาข่ายวงแหวนแบบพาสซีฟ และกำแพงเกเบี้ยน สำหรับเหมืองหิน ขั้นบันไดเหมืองเปิด และลาดตัดถนน',
    },
    checks: {
      en: ['Rockfall energy from the slope survey (catalog systems: DNS-50 active 50 kJ, GL-100 passive 100 kJ; higher classes quoted per project)', 'Anchor type, length and spacing confirmed by the project geotechnical engineer', 'Net height and post spacing along the catch line'],
      zh: ['根据边坡勘察确定落石能量（目录系统：DNS-50 主动 50 kJ、GL-100 被动 100 kJ；更高能级按项目报价）', '锚杆类型、长度与间距由项目岩土工程师确认', '拦截线的网高与立柱间距'],
      vi: ['Năng lượng đá rơi theo khảo sát mái dốc (hệ trong danh mục: DNS-50 chủ động 50 kJ, GL-100 thụ động 100 kJ; cấp cao hơn báo giá theo dự án)', 'Loại neo, chiều dài và khoảng cách do kỹ sư địa kỹ thuật dự án xác nhận', 'Chiều cao lưới và khoảng cách trụ dọc tuyến chắn'],
      th: ['พลังงานหินร่วงจากการสำรวจลาด (ระบบในแคตตาล็อก: DNS-50 แอคทีฟ 50 kJ, GL-100 พาสซีฟ 100 kJ; ระดับสูงกว่านี้เสนอราคาตามโครงการ)', 'ชนิด ความยาว และระยะสมอยึด ยืนยันโดยวิศวกรธรณีเทคนิคของโครงการ', 'ความสูงตาข่ายและระยะเสาตามแนวรับหิน'],
    },
    productSlugs: ['active-slope-protection-net-dns50', 'passive-slope-protection-barrier-gl100', 'galvanized-gabion-box-2x1x1m'],
    categorySlug: 'slope-protection',
    guideSlug: 'active-vs-passive-rockfall-protection',
  },
  {
    slug: 'water-conservancy',
    image: '/images/products/reno-mattress.jpg',
    title: { en: 'Water Conservancy & Flood Control', zh: '水利与防洪工程', vi: 'Thủy Lợi & Phòng Lũ', th: 'ชลประทานและการควบคุมน้ำท่วม' },
    description: {
      en: 'Gabion boxes, Reno mattresses and hexagonal wire mesh for riverbank protection, channel lining and scour control.',
      zh: '石笼网箱、雷诺护垫与六角网，用于河岸防护、渠道衬砌与防冲刷。',
      vi: 'Rọ đá, đệm Reno và lưới lục giác cho bảo vệ bờ sông, lót kênh và chống xói.',
      th: 'กล่องเกเบี้ยน เบาะรีโน และตาข่ายหกเหลี่ยม สำหรับป้องกันตลิ่ง บุร่องน้ำ และป้องกันการกัดเซาะ',
    },
    checks: {
      en: ['Flow velocity and bed material, which set Reno mattress thickness and stone size', 'Coating: heavy hot-dip galvanized (≥250 g/m² on gabion boxes) or PVC-coated for tidal and salt-spray sites', 'Box and mattress dimensions, diaphragm spacing and lacing wire'],
      zh: ['流速与河床材料（决定雷诺护垫厚度与填石粒径）', '镀层：重镀锌（石笼网箱 ≥250 g/m²），潮汐区与盐雾环境选包塑', '网箱与护垫尺寸、隔板间距与绑扎丝'],
      vi: ['Vận tốc dòng chảy và vật liệu lòng sông, quyết định độ dày đệm Reno và cỡ đá', 'Lớp phủ: mạ kẽm nhúng nóng nặng (≥250 g/m² với rọ đá) hoặc bọc PVC cho vùng triều và hơi muối', 'Kích thước rọ và đệm, khoảng cách vách ngăn và dây buộc'],
      th: ['ความเร็วการไหลและวัสดุท้องน้ำ ซึ่งกำหนดความหนาเบาะรีโนและขนาดหิน', 'การเคลือบ: ชุบสังกะสีหนัก (≥250 ก./ตร.ม. สำหรับกล่องเกเบี้ยน) หรือเคลือบ PVC สำหรับพื้นที่น้ำขึ้นลงและไอเค็ม', 'ขนาดกล่องและเบาะ ระยะผนังกั้น และลวดผูก'],
    },
    productSlugs: ['galvanized-gabion-box-2x1x1m', 'reno-mattress-6x2x0.3m', 'hexagonal-wire-mesh-25mm'],
    categorySlug: 'gabion',
    guideSlug: 'gabion-vs-concrete-retaining-wall',
  },
  {
    slug: 'industrial-factory',
    image: '/images/products/factory-noise-barrier.jpg',
    title: { en: 'Industrial & Factory Solutions', zh: '工厂与工业解决方案', vi: 'Giải Pháp Công Nghiệp & Nhà Xưởng', th: 'โซลูชันโรงงานและอุตสาหกรรม' },
    description: {
      en: 'Acoustic panels for factory boundaries, rooftop and ground equipment, fully enclosed noise covers, and welded mesh perimeter fencing.',
      zh: '工厂厂界、屋顶与地面设备用吸声屏障板、全封闭隔声罩，以及电焊网周界围栏。',
      vi: 'Tấm tiêu âm cho ranh giới nhà máy, thiết bị trên mái và mặt đất, vỏ bọc cách âm kín hoàn toàn, cùng hàng rào lưới hàn chu vi.',
      th: 'แผงดูดซับเสียงสำหรับแนวเขตโรงงาน อุปกรณ์บนหลังคาและบนพื้น ครอบกันเสียงแบบปิดมิด และรั้วตะแกรงเชื่อมรอบพื้นที่',
    },
    checks: {
      en: ['Noise source, measured level and the limit at the site boundary or nearest receiver', 'Required height and maintenance access (equipment screens 2.5 m, factory walls 4.0 m in the catalog)', 'Fire rating and ventilation needs for enclosures'],
      zh: ['噪声源、实测声级以及厂界或最近敏感点的限值', '所需高度与检修通道（目录款：设备屏 2.5 m、厂界墙 4.0 m）', '隔声罩的防火等级与通风需求'],
      vi: ['Nguồn ồn, mức đo thực tế và giới hạn tại ranh giới hoặc điểm nhận gần nhất', 'Chiều cao cần thiết và lối bảo trì (danh mục: tấm thiết bị 2,5 m, tường nhà máy 4,0 m)', 'Cấp chống cháy và nhu cầu thông gió cho vỏ bọc'],
      th: ['แหล่งเสียง ระดับที่วัดได้ และค่าจำกัดที่แนวเขตหรือผู้รับเสียงที่ใกล้ที่สุด', 'ความสูงที่ต้องการและทางเข้าบำรุงรักษา (ในแคตตาล็อก: แผงอุปกรณ์ 2.5 ม. ผนังโรงงาน 4.0 ม.)', 'ระดับทนไฟและความต้องการระบายอากาศของครอบกันเสียง'],
    },
    productSlugs: ['factory-noise-barrier-4m', 'equipment-noise-barrier-2.5m', 'fully-enclosed-noise-barrier', 'double-wire-fence-868'],
    categorySlug: 'noise-barrier',
    guideSlug: 'noise-barrier-types-comparison',
  },
  {
    slug: 'perimeter-security',
    image: '/images/products/razor-wire.jpg',
    title: { en: 'Perimeter Security & Access Control', zh: '周界安防与门禁管控', vi: 'Bảo Vệ Chu Vi & Kiểm Soát Ra Vào', th: 'รั้วป้องกันเขตและการควบคุมการเข้าถึง' },
    description: {
      en: '358 anti-climb panels, Y-post fencing with barbed wire or razor coil, concertina razor wire and blast barriers for substations, depots and secure sites.',
      zh: '358 防攀爬网片、Y 型柱刺绳/刀片刺绳围栏、螺旋刀片刺绳与防爆屏障，用于变电站、仓储场站与安保场所。',
      vi: 'Tấm chống leo 358, hàng rào trụ chữ Y kèm dây gai hoặc cuộn dao, dây thép gai lưỡi dao xoắn và rào chống nổ cho trạm biến áp, kho bãi và khu an ninh.',
      th: 'แผงกันปีน 358 รั้วเสา Y พร้อมลวดหนามหรือขดลวดใบมีด ลวดหนามใบมีดแบบขด และแนวกั้นกันระเบิด สำหรับสถานีไฟฟ้า คลังสินค้า และพื้นที่รักษาความปลอดภัย',
    },
    checks: {
      en: ['Security level: fence height, anti-climb aperture and top treatment (barbed wire or razor coil)', 'Post size, spacing and foundation for the soil and wind at site', 'Gate positions and how the fence ties into existing walls'],
      zh: ['安防等级：围栏高度、防攀爬网孔与顶部处理（刺绳或刀片刺绳）', '适合现场土质与风况的立柱规格、间距与基础', '大门位置以及与既有围墙的衔接方式'],
      vi: ['Cấp an ninh: chiều cao, mắt lưới chống leo và xử lý đỉnh (dây gai hoặc cuộn dao)', 'Cỡ trụ, khoảng cách và móng phù hợp đất và gió tại công trường', 'Vị trí cổng và cách nối hàng rào với tường hiện có'],
      th: ['ระดับความปลอดภัย: ความสูงรั้ว ช่องตากันปีน และส่วนบน (ลวดหนามหรือขดลวดใบมีด)', 'ขนาดเสา ระยะ และฐานรากที่เหมาะกับดินและลมหน้างาน', 'ตำแหน่งประตูและการเชื่อมรั้วกับกำแพงเดิม'],
    },
    productSlugs: ['anti-climb-fence-358', 'security-fence-barbed-top', 'razor-barbed-wire-bto22', 'heavy-duty-blast-barrier-2.5m'],
    categorySlug: 'fence',
    guideSlug: 'chain-link-fence-specification-guide',
  },
  {
    slug: 'agriculture-farming',
    image: '/images/products/cattle-fence.jpg',
    title: { en: 'Agriculture & Livestock Farming', zh: '农牧业与养殖', vi: 'Nông Nghiệp & Chăn Nuôi', th: 'เกษตรกรรมและการปศุสัตว์' },
    description: {
      en: 'Hinge-joint field fence, hexagonal poultry mesh, barbed wire and chain link for farms, ranches and livestock enclosures.',
      zh: '铰接节牧场围栏、六角家禽网、刺绳与勾花网，用于农场、牧场与畜禽圈舍。',
      vi: 'Hàng rào đồng cỏ khớp bản lề, lưới lục giác cho gia cầm, dây thép gai và lưới mắt cáo cho trang trại và chuồng gia súc.',
      th: 'รั้วทุ่งหญ้าข้อต่อบานพับ ตาข่ายหกเหลี่ยมสำหรับสัตว์ปีก ลวดหนาม และลวดตาข่ายลูกโซ่ สำหรับฟาร์มและคอกปศุสัตว์',
    },
    checks: {
      en: ['Animal type and size, which set fence height and the bottom mesh opening', 'Zinc coating class for the climate (field fence: ≥120 g/m² Class 1 or ≥230 g/m² Class 3)', 'Run length and roll length to plan posts and strainers'],
      zh: ['牲畜种类与体型（决定围栏高度与底部网孔）', '按气候选择镀锌等级（牧场围栏：≥120 g/m² Class 1 或 ≥230 g/m² Class 3）', '围栏总长与卷长，用于规划立柱和拉紧装置'],
      vi: ['Loại và kích cỡ vật nuôi, quyết định chiều cao và mắt lưới dưới cùng', 'Cấp lớp kẽm theo khí hậu (hàng rào đồng cỏ: ≥120 g/m² Class 1 hoặc ≥230 g/m² Class 3)', 'Tổng chiều dài tuyến và chiều dài cuộn để bố trí trụ và bộ căng'],
      th: ['ชนิดและขนาดสัตว์ ซึ่งกำหนดความสูงรั้วและช่องตาด้านล่าง', 'ระดับการชุบสังกะสีตามสภาพอากาศ (รั้วทุ่งหญ้า: ≥120 ก./ตร.ม. Class 1 หรือ ≥230 ก./ตร.ม. Class 3)', 'ความยาวแนวรั้วและความยาวม้วนเพื่อวางแผนเสาและอุปกรณ์ดึง'],
    },
    productSlugs: ['cattle-fence-150mm', 'hexagonal-wire-mesh-25mm', 'steel-barbed-wire-12x14', 'chain-link-fence-50mm'],
    categorySlug: 'wire-mesh',
    guideSlug: 'galvanized-vs-pvc-vs-galfan-wire-coating',
  },
  {
    slug: 'environmental-ecology',
    image: '/images/products/gabion-box.jpg',
    title: { en: 'Environmental & Ecological Engineering', zh: '环境与生态工程', vi: 'Kỹ Thuật Môi Trường & Sinh Thái', th: 'วิศวกรรมสิ่งแวดล้อมและนิเวศวิทยา' },
    description: {
      en: 'Gabion and Reno mattress structures that can be vegetated, plus active slope mesh for erosion-prone cuts and embankments.',
      zh: '可覆绿的石笼与雷诺护垫结构，以及用于易冲刷挖方与路堤的主动边坡防护网。',
      vi: 'Kết cấu rọ đá và đệm Reno có thể phủ xanh, cùng lưới bảo vệ mái dốc chủ động cho taluy đào và đắp dễ xói.',
      th: 'โครงสร้างเกเบี้ยนและเบาะรีโนที่ปลูกพืชคลุมได้ พร้อมตาข่ายป้องกันลาดแบบแอคทีฟสำหรับลาดตัดและคันดินที่เสี่ยงการกัดเซาะ',
    },
    checks: {
      en: ['Slope angle, soil type and rainfall, which decide between gabion, mattress and slope mesh', 'Fill design: stone only, or a soil-and-stone mix where planting is required', 'Coating for wet or saline ground'],
      zh: ['坡度、土质与降雨（决定选石笼、护垫还是边坡网）', '填料设计：纯石料，或需要绿化时采用土石混合', '潮湿或盐碱地的镀层选择'],
      vi: ['Độ dốc, loại đất và lượng mưa, quyết định chọn rọ đá, đệm hay lưới mái dốc', 'Thiết kế vật liệu chèn: chỉ đá, hoặc hỗn hợp đất đá khi cần trồng cây', 'Lớp phủ cho nền ẩm hoặc nhiễm mặn'],
      th: ['มุมลาด ชนิดดิน และปริมาณฝน ซึ่งตัดสินว่าจะใช้เกเบี้ยน เบาะ หรือตาข่ายลาด', 'การออกแบบวัสดุบรรจุ: หินล้วน หรือดินผสมหินเมื่อต้องปลูกพืช', 'การเคลือบสำหรับพื้นเปียกหรือดินเค็ม'],
    },
    productSlugs: ['galvanized-gabion-box-2x1x1m', 'reno-mattress-6x2x0.3m', 'active-slope-protection-net-dns50'],
    categorySlug: 'natural-disaster-protection',
    guideSlug: 'gabion-retaining-wall-guide',
  },
  {
    slug: 'residential-community',
    image: '/images/products/chain-link.jpg',
    title: { en: 'Residential & Community Solutions', zh: '住宅与社区解决方案', vi: 'Giải Pháp Dân Cư & Cộng Đồng', th: 'โซลูชันที่อยู่อาศัยและชุมชน' },
    description: {
      en: 'PVC-coated Holland mesh, 868 double-wire panels, chain link and sports-court fencing for housing estates, schools and community grounds.',
      zh: '包塑荷兰网、868 双丝网片、勾花网与球场围网，用于住宅小区、学校与社区场地。',
      vi: 'Lưới Hà Lan bọc PVC, tấm hàng rào dây đôi 868, lưới mắt cáo và hàng rào sân thể thao cho khu dân cư, trường học và sân cộng đồng.',
      th: 'ตาข่ายฮอลแลนด์เคลือบ PVC แผงลวดคู่ 868 ลวดตาข่ายลูกโซ่ และรั้วสนามกีฬา สำหรับหมู่บ้าน โรงเรียน และพื้นที่ชุมชน',
    },
    checks: {
      en: ['Height and colour (common RAL 6005 green / RAL 9005 black)', 'Panel or roll system, and how the fence meets the ground on sloping sites', 'Ball-stop height for sports courts (3.0–6.0 m options)'],
      zh: ['高度与颜色（常用 RAL 6005 绿 / RAL 9005 黑）', '网片式或卷网式，以及坡地处的贴地处理', '球场挡球高度（3.0–6.0 m 可选）'],
      vi: ['Chiều cao và màu (phổ biến RAL 6005 xanh / RAL 9005 đen)', 'Hệ tấm hay cuộn, và cách xử lý chân rào ở địa hình dốc', 'Chiều cao chắn bóng cho sân thể thao (3,0–6,0 m)'],
      th: ['ความสูงและสี (นิยม RAL 6005 เขียว / RAL 9005 ดำ)', 'ระบบแผงหรือม้วน และการจัดการแนวรั้วติดพื้นบนพื้นที่ลาด', 'ความสูงกันลูกสำหรับสนามกีฬา (3.0–6.0 ม.)'],
    },
    productSlugs: ['holland-wire-mesh-50mm', 'double-wire-fence-868', 'chain-link-fence-50mm', 'stadium-fence-50mm'],
    categorySlug: 'fence',
    guideSlug: 'chain-link-fence-specification-guide',
  },
];

export const SOLUTIONS_FAQ: { q: L4; a: L4 }[] = [
  {
    q: { en: 'What wire mesh products does Angu supply for construction projects?', zh: '安固为建筑项目提供哪些丝网产品？', vi: 'Angu cung cấp sản phẩm lưới thép nào cho dự án xây dựng?', th: 'Angu จัดหาผลิตภัณฑ์ตะแกรงลวดใดสำหรับโครงการก่อสร้าง?' },
    a: {
      en: 'Welded wire mesh panels for reinforcement and partitions, hot-dip galvanized gabion boxes for retaining walls, and Australian or North American temporary fence panels for site perimeters. Each product page lists its standard, size options, MOQ and lead time.',
      zh: '用于加固与隔断的电焊网片、用于挡土墙的热镀锌石笼网箱，以及用于工地周界的澳标或北美临时围栏。每个产品页都列出了执行标准、规格选项、起订量与交期。',
      vi: 'Tấm lưới thép hàn cho gia cố và vách ngăn, rọ đá mạ kẽm nhúng nóng cho tường chắn đất, và tấm hàng rào tạm chuẩn Úc hoặc Bắc Mỹ cho chu vi công trường. Mỗi trang sản phẩm ghi rõ tiêu chuẩn, quy cách, MOQ và thời gian giao hàng.',
      th: 'แผงตะแกรงเหล็กเชื่อมสำหรับเสริมแรงและกั้นพื้นที่ กล่องเกเบี้ยนชุบสังกะสีแบบจุ่มร้อนสำหรับกำแพงกันดิน และแผงรั้วชั่วคราวมาตรฐานออสเตรเลียหรืออเมริกาเหนือสำหรับรอบไซต์ก่อสร้าง แต่ละหน้าสินค้าระบุมาตรฐาน ขนาด MOQ และระยะเวลาผลิต',
    },
  },
  {
    q: { en: 'How effective are Angu noise barriers for highways and railways?', zh: '安固声屏障对公路和铁路的降噪效果如何？', vi: 'Hiệu quả của tấm chắn ồn Angu cho cao tốc và đường sắt như thế nào?', th: 'ประสิทธิภาพของแผงกั้นเสียง Angu สำหรับทางหลวงและทางรถไฟเป็นอย่างไร?' },
    a: {
      en: 'Catalog panels are absorptive steel (NRC 0.85–0.90) or transparent PC / laminated glass (STC 30–33). Rated insertion loss runs from 10–15 dB(A) for the 3 m highway panel to 20–30 dB(A) for fully enclosed covers. Panels reference GB/T 19889 and ISO 717 (rail model: EN 16272); attenuation on site also depends on barrier height, length and layout.',
      zh: '目录款为吸声钢板（NRC 0.85–0.90）或透明 PC/夹胶玻璃（STC 30–33）。标称插入损失从 3 m 公路屏的 10–15 dB(A) 到全封闭罩的 20–30 dB(A)。板材参照 GB/T 19889 与 ISO 717（轨道款参照 EN 16272）；现场降噪量还取决于屏障高度、长度与布设。',
      vi: 'Tấm trong danh mục gồm thép hút âm (NRC 0,85–0,90) hoặc PC / kính dán trong suốt (STC 30–33). Tổn thất chèn danh định từ 10–15 dB(A) với tấm cao tốc 3 m đến 20–30 dB(A) với vỏ bọc kín. Tấm tham chiếu GB/T 19889 và ISO 717 (mẫu đường sắt: EN 16272); mức giảm ồn thực tế còn phụ thuộc chiều cao, chiều dài và bố trí.',
      th: 'แผงในแคตตาล็อกเป็นเหล็กดูดซับเสียง (NRC 0.85–0.90) หรือ PC / กระจกลามิเนตโปร่งใส (STC 30–33) ค่าลดเสียงแทรกที่ระบุตั้งแต่ 10–15 dB(A) สำหรับแผงทางหลวง 3 ม. ถึง 20–30 dB(A) สำหรับครอบปิดมิด อ้างอิง GB/T 19889 และ ISO 717 (รุ่นระบบราง: EN 16272) ระดับลดเสียงจริงหน้างานยังขึ้นกับความสูง ความยาว และการจัดวาง',
    },
  },
  {
    q: { en: 'What rockfall protection systems are available for mining and road cuts?', zh: '矿山与道路边坡有哪些落石防护系统可选？', vi: 'Có hệ thống chống đá rơi nào cho mỏ và taluy đường?', th: 'มีระบบป้องกันหินร่วงใดสำหรับเหมืองและลาดตัดถนน?' },
    a: {
      en: 'Two catalog systems: DNS-50 active slope mesh (Tecco G65/3, ≥1770 MPa wire, 50 kJ) anchored to the face, and GL-100 passive ring-net barrier (100 kJ, 3–5 m net height, 10 m post spacing) at the catch line. Both reference GB/T 31444 and ETAG 027. Higher energy classes are quoted per project from the rockfall study.',
      zh: '目录内两套系统：DNS-50 主动防护网（Tecco G65/3，钢丝 ≥1770 MPa，50 kJ）以锚杆固定于坡面；GL-100 被动环形网屏障（100 kJ，网高 3–5 m，立柱间距 10 m）设于拦截线。两者参照 GB/T 31444 与 ETAG 027。更高能级按落石勘察结果逐项目报价。',
      vi: 'Hai hệ trong danh mục: lưới chủ động DNS-50 (Tecco G65/3, dây ≥1770 MPa, 50 kJ) neo vào mặt dốc, và hàng rào lưới vòng thụ động GL-100 (100 kJ, cao lưới 3–5 m, khoảng trụ 10 m) tại tuyến chắn. Cả hai tham chiếu GB/T 31444 và ETAG 027. Cấp năng lượng cao hơn được báo giá theo dự án dựa trên khảo sát đá rơi.',
      th: 'ระบบในแคตตาล็อกสองแบบ: ตาข่ายแอคทีฟ DNS-50 (Tecco G65/3 ลวด ≥1770 MPa, 50 kJ) ยึดกับหน้าลาดด้วยสมอ และแนวกั้นตาข่ายวงแหวนพาสซีฟ GL-100 (100 kJ สูง 3–5 ม. ระยะเสา 10 ม.) ที่แนวรับหิน ทั้งสองอ้างอิง GB/T 31444 และ ETAG 027 ระดับพลังงานสูงกว่านี้เสนอราคาตามโครงการจากผลสำรวจหินร่วง',
    },
  },
  {
    q: { en: 'How long do gabion structures last in water?', zh: '石笼结构在水环境中能用多久？', vi: 'Kết cấu rọ đá dùng được bao lâu trong môi trường nước?', th: 'โครงสร้างเกเบี้ยนใช้งานในน้ำได้นานเท่าใด?' },
    a: {
      en: 'Service life depends on coating and water chemistry rather than a fixed number. Our gabion boxes use heavy hot-dip galvanizing (≥250 g/m²) and Reno mattresses ≥220 g/m²; for tidal, salt-spray or polluted water we supply PVC-coated wire. Double-twist mesh does not unravel if a single wire is cut.',
      zh: '使用寿命取决于镀层与水质，不宜给固定年限。石笼网箱采用重镀锌（≥250 g/m²），雷诺护垫 ≥220 g/m²；潮汐区、盐雾或污染水体可选包塑钢丝。双绞六角网单根钢丝被切断也不会散开。',
      vi: 'Tuổi thọ phụ thuộc lớp phủ và chất lượng nước chứ không phải một con số cố định. Rọ đá mạ kẽm nhúng nóng nặng (≥250 g/m²), đệm Reno ≥220 g/m²; vùng triều, hơi muối hoặc nước ô nhiễm dùng dây bọc PVC. Lưới xoắn kép không bị bung khi một sợi dây bị cắt.',
      th: 'อายุการใช้งานขึ้นกับการเคลือบและคุณภาพน้ำ ไม่ใช่ตัวเลขตายตัว กล่องเกเบี้ยนชุบสังกะสีหนัก (≥250 ก./ตร.ม.) เบาะรีโน ≥220 ก./ตร.ม. สำหรับพื้นที่น้ำขึ้นลง ไอเค็ม หรือน้ำปนเปื้อน ใช้ลวดเคลือบ PVC ตาข่ายบิดเกลียวคู่ไม่หลุดลุ่ยแม้ลวดเส้นเดียวถูกตัด',
    },
  },
  {
    q: { en: 'Can Angu customize products for a specific project?', zh: '安固能否按项目定制？', vi: 'Angu có thể tùy chỉnh sản phẩm theo dự án không?', th: 'Angu ผลิตตามข้อกำหนดเฉพาะของโครงการได้หรือไม่?' },
    a: {
      en: 'Yes. Send drawings, a specification or site photos; we confirm wire diameter, aperture, panel size and coating, then quote FOB Tianjin. Production lead time is 5–45 days depending on the product (see the tables above) and is confirmed per order after drawing approval.',
      zh: '可以。提供图纸、技术规格或现场照片，我们确认丝径、网孔、网片尺寸与镀层后按天津港 FOB 报价。生产交期按产品 5–45 天不等（见上方各方案表格），图纸确认后逐单确认。',
      vi: 'Có. Gửi bản vẽ, thông số hoặc ảnh hiện trường; chúng tôi xác nhận đường kính dây, mắt lưới, kích thước tấm và lớp phủ rồi báo giá FOB Thiên Tân. Thời gian sản xuất 5–45 ngày tùy sản phẩm (xem bảng ở trên) và được xác nhận theo từng đơn sau khi duyệt bản vẽ.',
      th: 'ได้ ส่งแบบ ข้อกำหนด หรือรูปหน้างาน เรายืนยันขนาดลวด ช่องตา ขนาดแผง และการเคลือบ แล้วเสนอราคา FOB เทียนจิน ระยะเวลาผลิต 5–45 วันตามสินค้า (ดูตารางด้านบน) และยืนยันรายคำสั่งซื้อหลังอนุมัติแบบ',
    },
  },
];
