import type {Metadata} from 'next';
import { categoryHref, categoryMap, CATEGORY_PARENT } from '@/lib/pillars';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getProduct, getCatalog, getBlogPosts} from '@/lib/api';
import {generatePageMeta} from '@/lib/seo-utils';
import {getProductRelatedPosts, RELATED_READING_LABEL} from '@/lib/blog-product-links';
import {pickRelatedProducts} from '@/lib/related-products';
import {hasBlogTranslation} from '@/lib/blog-locales';
import {InquiryButtonLarge} from '@/components/inquiry/InquiryButtonLarge';
import {ProductQuoteForm} from '@/components/products/ProductQuoteForm';
import GabionCostBlock from '@/components/gabion/GabionCostBlock';
import {ProductCard} from '@/components/products/ProductCard';
import ProductGallery from '@/components/products/ProductGallery';
import type {Product} from '@/types/product';
import {tLabel} from '@/lib/i18n';
import {renderMarkdown} from '@/lib/markdown';
import {routing, locales as fullLocales} from '@/lib/routing';
import {QUOTE_NOTE_EN, QUOTE_NOTE_ZH, MOQ_TRIAL_NOTE_EN, MOQ_TRIAL_NOTE_ZH, TEST_REPORT_NOTE_EN, TEST_REPORT_NOTE_ZH} from '@/lib/company';

// 页面级 revalidate：与 fetch 级的 REVALIDATE_SECONDS 保持一致。
// stale-while-revalidate 的窗口在 next.config.ts 的 expireTime 里配
// （Next 16 已废弃路由级 expireTime，写在这里不生效）。
export const revalidate = 300;


/**
 * 后台导入的 seo_title 常自带品牌尾巴（… | Angu / … | 安固）。
 * 拼 <title> 和渲染 <h1> 前都要先剥掉，否则会变成「… | Angu | Angu Wire Mesh」，
 * 或者让 h1 里堆一层跟产品无关的品牌名。
 */
function stripBrandSuffix(t: string): string {
  return t.replace(/\s*[|｜]\s*(Angu(\s+Wire\s+Mesh)?|安固(丝网)?)\s*$/i, '').trim();
}

/**
 * Markdown → 纯文本，用于结构化数据。
 * 只做「去标记」不改变语义：代码块、图片、链接目标、标题井号、强调符号、表格竖线。
 * 顺序有讲究——链接要在强调符号之前处理，否则 [**粗体**](url) 会留下空括号。
 */
function plainText(md: string, max: number): string {
  const s = (md || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/\|/g, ' ')
    .replace(/[*_`~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length <= max) return s;

  const head = s.slice(0, max);
  // 优先切在句末。硬切 max 会留下半个句子（实测出现过 "…a perforated face towards the"），
  // 喂给 Google 的 description 读起来像坏数据。
  const cut = Math.max(
    head.lastIndexOf('. '), head.lastIndexOf('? '), head.lastIndexOf('! '),
    head.lastIndexOf('。'), head.lastIndexOf('？'), head.lastIndexOf('！'),
  );
  // 句号可能来自缩写（e.g. / vs.），太靠前就退化成按词边界切，避免只剩小半句
  if (cut > max * 0.6) return head.slice(0, cut + 1).trim();

  const space = head.lastIndexOf(' ');
  return `${(space > 0 ? head.slice(0, space) : head).trim()}…`;
}

/**
 * 从 priceRemark（如 "FOB Tianjin, per m2"）解析计价单位。
 * 旧版前台把单位硬编码成 "/unit"，导致 $100/m² 被显示成 $100/件。
 */
function priceUnit(remark?: string): string {
  const m = (remark || '').toLowerCase().match(/per\s+(m2|m²|square meter|panel|piece|pcs|roll|coil|linear meter|meter)/);
  if (!m) return '';
  const map: Record<string, string> = {
    m2: 'm²', 'm²': 'm²', 'square meter': 'm²',
    panel: 'panel', piece: 'piece', pcs: 'pcs', roll: 'roll', coil: 'coil',
    meter: 'm', 'linear meter': 'linear m',
  };
  return map[m[1]] || '';
}

/**
 * AggregateOffer 的价格区间。
 * 常规款按 1.35 倍、归整到 5 美元档估算上限；但同一 SKU 有多个材质/规格版本时，
 * priceRemark 会直接写两个价（如「steel $35 / aluminum $65」），此时必须以实际报价为准。
 * 否则富结果会显示 $35–$45，而页面铝制款标价 $65 —— 结构化数据与页面自相矛盾。
 */
/**
 * Product.category 用 Google 产品分类目录（taxonomy）的英文路径。
 * 此前直接写本地化品类名（「丝网类」「แผงกั้นเสียง」），GSC 商家信息报告判为
 * 「字段 category 中的值无效」。目录里没有声屏障/石笼的专门类目，按最接近的上级归类：
 * 围栏/声屏障 → Fencing & Barriers（128），丝网/石笼/边坡 → Building Materials（115）。
 */
const GOOGLE_CATEGORY: Record<string, string> = {
  fence: 'Hardware > Fencing & Barriers',
  'noise-barrier': 'Hardware > Fencing & Barriers',
  'wire-mesh': 'Hardware > Building Materials',
  gabion: 'Hardware > Building Materials',
  'slope-protection': 'Hardware > Building Materials',
  'natural-disaster-protection': 'Hardware > Building Materials',
};
const GOOGLE_CATEGORY_BY_PRODUCT: Record<string, string> = {
  'concert-crowd-barrier': 'Hardware > Fencing & Barriers > Safety & Crowd Control Barriers',
};

function priceRange(price: number, remark?: string): {low: number; high: number; count: number} {
  const quoted = (remark || '').match(/\$\s*\d+(?:\.\d+)?/g) || [];
  const amounts = quoted
    .map(s => Number(s.replace(/[^\d.]/g, '')))
    .filter(n => Number.isFinite(n) && n > 0);
  if (amounts.length >= 2) {
    return {
      low: Math.min(price, ...amounts),
      high: Math.max(price, ...amounts),
      count: new Set([price, ...amounts]).size,
    };
  }
  // 只有一个挂牌价时，low = high = 挂牌价。
  // 旧版按 price × 1.35 归整出上限（$21 → $21–30），那个上限是编的：
  // 页面从头到尾只显示一个 $21/m²，富结果却告诉买家「可能报到 30」，两边对不上。
  // 真有价差的产品，把价格写进 unit（如 "per m² — $21 base / $35 with 4 mm skin"），
  // 上面的 amounts 分支会自动取实际最低/最高，不需要估算。
  return {low: price, high: price, count: 1};
}

/**
 * Offer.deliveryLeadTime 的交期区间。
 * 库里 lead_time_days 形如 "7-15"（标准规格→定制规格）或 "20"，
 * 数据来自产品正文的 Lead Time 行 / FAQ 的交期答案，逐款核对过。
 * 没填的产品回退 20 天 —— 这是本站此前的统一口径，不能凭空给更短的数字。
 */
function leadTimeRange(raw?: string): {min: number; max: number} {
  const s = (raw || '').trim();
  const range = s.match(/^(\d+)\s*[-–]\s*(\d+)$/);
  if (range) {
    const a = Number(range[1]);
    const b = Number(range[2]);
    return {min: Math.min(a, b), max: Math.max(a, b)};
  }
  const single = s.match(/^(\d+)$/);
  if (single) {
    const v = Number(single[1]);
    return {min: v, max: v};
  }
  return {min: 20, max: 20};
}

const specLabels: Record<string, Record<string, string>> = {
  // Basic
  material: {zh: '材质', en: 'Material', vi: 'Vật liệu', th: 'วัสดุ'},
  wireDiameter: {zh: '丝径', en: 'Wire Diameter', vi: 'Đường kính dây', th: 'เส้นผ่านศูนย์กลางลวด'},
  wireGauge: {zh: '线径', en: 'Wire Gauge', vi: 'Cỡ dây', th: 'ขนาดลวด'},
  meshAperture: {zh: '网孔', en: 'Mesh Aperture', vi: 'Mắt lưới', th: 'ขนาดตาข่าย'},
  surfaceTreatment: {zh: '表面处理', en: 'Surface Treatment', vi: 'Xử lý bề mặt', th: 'การเคลือบผิว'},
  surface: {zh: '表面处理', en: 'Surface Treatment', vi: 'Xử lý bề mặt', th: 'การเคลือบผิว'},
  coating: {zh: '涂层', en: 'Coating', vi: 'Lớp phủ', th: 'สารเคลือบ'},
  dimensions: {zh: '尺寸', en: 'Dimensions', vi: 'Kích thước', th: 'ขนาด'},
  width: {zh: '宽度', en: 'Width', vi: 'Chiều rộng', th: 'ความกว้าง'},
  length: {zh: '长度', en: 'Length', vi: 'Chiều dài', th: 'ความยาว'},
  height: {zh: '高度', en: 'Height', vi: 'Chiều cao', th: 'ความสูง'},
  weight: {zh: '重量', en: 'Weight', vi: 'Trọng lượng', th: 'น้ำหนัก'},
  colors: {zh: '颜色', en: 'Colors', vi: 'Màu sắc', th: 'สี'},
  tensileStrength: {zh: '抗拉强度', en: 'Tensile Strength', vi: 'Độ bền kéo', th: 'แรงดึง'},
  breakingStrength: {zh: '断裂强度', en: 'Breaking Strength', vi: 'Độ bền đứt', th: 'แรงแตกหัก'},
  impactResistance: {zh: '抗冲击性', en: 'Impact Resistance', vi: 'Khả năng chống va đập', th: 'ความต้านทานแรงกระแทก'},
  standard: {zh: '标准', en: 'Standard', vi: 'Tiêu chuẩn', th: 'มาตรฐาน'},
  certifications: {zh: '认证', en: 'Certifications', vi: 'Chứng nhận', th: 'การรับรอง'},
  // Ordering & logistics — 侧栏单独成块，不进技术规格表
  leadTime: {zh: '交期', en: 'Lead Time', vi: 'Thời gian giao hàng', th: 'ระยะเวลาจัดส่ง'},
  loadingQty: {zh: '装柜量', en: 'Loading Quantity', vi: 'Số lượng xếp container', th: 'ปริมาณบรรจุตู้'},
  packaging: {zh: '包装方式', en: 'Packaging', vi: 'Đóng gói', th: 'การบรรจุ'},
  // Wire mesh specifics
  rollLength: {zh: '卷长', en: 'Roll Length', vi: 'Chiều dài cuộn', th: 'ความยาวม้วน'},
  weaveType: {zh: '编织方式', en: 'Weave Type', vi: 'Kiểu dệt', th: 'รูปแบบการทอ'},
  knotType: {zh: '结节类型', en: 'Knot Type', vi: 'Loại nút', th: 'ประเภทปม'},
  panelSize: {zh: '网片尺寸', en: 'Panel Size', vi: 'Kích thước tấm', th: 'ขนาดแผง'},
  unitSize: {zh: '单元尺寸', en: 'Unit Size', vi: 'Kích thước đơn vị', th: 'ขนาดหน่วย'},
  outerMesh: {zh: '外层网面', en: 'Outer Mesh', vi: 'Lưới ngoài', th: 'ตาข่ายด้านนอก'},
  innerMesh: {zh: '内层网面', en: 'Inner Mesh', vi: 'Lưới trong', th: 'ตาข่ายด้านใน'},
  net: {zh: '网面', en: 'Net', vi: 'Lưới', th: 'ตาข่าย'},
  // Barbed wire
  bladeType: {zh: '刀片类型', en: 'Blade Type', vi: 'Loại lưỡi', th: 'ประเภทใบมีด'},
  bladeThickness: {zh: '刀片厚度', en: 'Blade Thickness', vi: 'Độ dày lưỡi', th: 'ความหนาใบมีด'},
  coilDiameter: {zh: '卷径', en: 'Coil Diameter', vi: 'Đường kính cuộn', th: 'เส้นผ่านศูนย์กลางขด'},
  loopsPerCoil: {zh: '每卷圈数', en: 'Loops Per Coil', vi: 'Số vòng/cuộn', th: 'จำนวนรอบ/ขด'},
  barbSpacing: {zh: '刺间距', en: 'Barb Spacing', vi: 'Khoảng cách gai', th: 'ระยะห่างหนาม'},
  barbLength: {zh: '刺长', en: 'Barb Length', vi: 'Chiều dài gai', th: 'ความยาวหนาม'},
  // Fence / Barrier
  post: {zh: '立柱', en: 'Post', vi: 'Cột', th: 'เสา'},
  frame: {zh: '边框', en: 'Frame', vi: 'Khung', th: 'โครง'},
  face: {zh: '面板', en: 'Face', vi: 'Mặt tấm', th: 'แผงหน้า'},
  facePlate: {zh: '面板', en: 'Face Plate', vi: 'Tấm mặt', th: 'แผ่นหน้า'},
  infill: {zh: '填充物', en: 'Infill', vi: 'Vật liệu lấp đầy', th: 'วัสดุอุด'},
  panelHeight: {zh: '屏体高度', en: 'Panel Height', vi: 'Chiều cao tấm', th: 'ความสูงแผง'},
  panelWidth: {zh: '屏体宽度', en: 'Panel Width', vi: 'Chiều rộng tấm', th: 'ความกว้างแผง'},
  structure: {zh: '结构', en: 'Structure', vi: 'Cấu trúc', th: 'โครงสร้าง'},
  connection: {zh: '连接方式', en: 'Connection', vi: 'Kết nối', th: 'การเชื่อมต่อ'},
  foundation: {zh: '基础', en: 'Foundation', vi: 'Móng', th: 'ฐานราก'},
  installType: {zh: '安装方式', en: 'Install Type', vi: 'Kiểu lắp đặt', th: 'ประเภทการติดตั้ง'},
  railType: {zh: '横梁类型', en: 'Rail Type', vi: 'Loại ray', th: 'ประเภทราง'},
  railSize: {zh: '横梁尺寸', en: 'Rail Size', vi: 'Kích thước ray', th: 'ขนาดราง'},
  model: {zh: '型号', en: 'Model', vi: 'Mẫu', th: 'รุ่น'},
  // Stage / crowd barrier：一个 SKU 挂两个材质版本（2026-11-28 铝制并入钢制主 SKU）
  materialOptions: {zh: '材质选项', en: 'Material Options', vi: 'Tùy chọn vật liệu', th: 'ตัวเลือกวัสดุ'},
  steelVersion: {zh: '钢制款', en: 'Steel Version', vi: 'Bản thép', th: 'รุ่นเหล็ก'},
  aluminumVersion: {zh: '铝制款', en: 'Aluminum Version', vi: 'Bản nhôm', th: 'รุ่นอะลูมิเนียม'},
  transparentOption: {zh: '透明选项', en: 'Transparent Option', vi: 'Tùy chọn trong suốt', th: 'ตัวเลือกโปร่งใส'},
  // Noise barrier
  noiseReduce: {zh: '降噪量', en: 'Noise Reduction', vi: 'Giảm tiếng ồn', th: 'การลดเสียง'},
  noiseReduction: {zh: '降噪系数(NRC)', en: 'NRC', vi: 'Hệ số giảm ồn (NRC)', th: 'ค่าสัมประสิทธิ์ลดเสียง (NRC)'},
  soundAbsorbing: {zh: '吸声性能', en: 'Sound Absorbing', vi: 'Hấp thụ âm thanh', th: 'การดูดซับเสียง'},
  acousticFill: {zh: '吸音填充', en: 'Acoustic Fill', vi: 'Vật liệu tiêu âm', th: 'วัสดุดูดซับเสียง'},
  // Safety / Blast
  blastResistance: {zh: '抗爆等级', en: 'Blast Resistance', vi: 'Khả năng chống nổ', th: 'ความต้านทานระเบิด'},
  fireRating: {zh: '防火等级', en: 'Fire Rating', vi: 'Xếp hạng chống cháy', th: 'ระดับการทนไฟ'},
  fireClass: {zh: '防火类别', en: 'Fire Class', vi: 'Loại chống cháy', th: 'ประเภทการทนไฟ'},
  weatherRating: {zh: '耐候等级', en: 'Weather Rating', vi: 'Xếp hạng thời tiết', th: 'ทนสภาพอากาศ'},
  windLoad: {zh: '风荷载', en: 'Wind Load', vi: 'Tải trọng gió', th: 'แรงลม'},
  antiRam: {zh: '防撞等级', en: 'Anti-Ram', vi: 'Chống đâm', th: 'ป้องกันการชน'},
  ballistic: {zh: '防弹等级', en: 'Ballistic', vi: 'Chống đạn', th: 'กันกระสุน'},
  lifespan: {zh: '使用寿命', en: 'Lifespan', vi: 'Tuổi thọ', th: 'อายุการใช้งาน'},
  // Slope protection
  geogrid: {zh: '土工格栅', en: 'Geogrid', vi: 'Lưới địa kỹ thuật', th: 'จีโอกริด'},
  geotextile: {zh: '土工布', en: 'Geotextile', vi: 'Vải địa kỹ thuật', th: 'จีโอเท็กซ์ไทล์'},
  rope: {zh: '绳索', en: 'Rope', vi: 'Dây cáp', th: 'เชือก'},
  anchor: {zh: '锚固', en: 'Anchor', vi: 'Neo', th: 'สมอ'},
  brakingElement: {zh: '制动单元', en: 'Braking Element', vi: 'Bộ phận hãm', th: 'อุปกรณ์เบรก'},
  // ── Added items (camelCase keys, data-driven) ──
  anchorCable: {zh: '锚索', en: 'Anchor Cable', vi: 'Cáp neo', th: 'สายเคเบิลสมอ'},
  anchorSpacing: {zh: '锚固间距', en: 'Anchor Spacing', vi: 'Khoảng cách neo', th: 'ระยะห่างสมอ'},
  anchorType: {zh: '锚固类型', en: 'Anchor Type', vi: 'Loại neo', th: 'ประเภทสมอ'},
  backStep: {zh: '后退台阶', en: 'Back Step', vi: 'Bậc lùi', th: 'ขั้นถอยหลัง'},
  barbType: {zh: '刺类型', en: 'Barb Type', vi: 'Loại gai', th: 'ประเภทหนาม'},
  barbWire: {zh: '刺铁丝', en: 'Barb Wire', vi: 'Dây thép gai', th: 'ลวดหนาม'},
  barbedWire: {zh: '刺铁丝', en: 'Barbed Wire', vi: 'Dây thép gai', th: 'ลวดหนาม'},
  base: {zh: '底座', en: 'Base', vi: 'Đế', th: 'ฐาน'},
  beamLength: {zh: '横梁长度', en: 'Beam Length', vi: 'Chiều dài dầm', th: 'ความยาวคาน'},
  beamThickness: {zh: '横梁厚度', en: 'Beam Thickness', vi: 'Độ dày dầm', th: 'ความหนาคาน'},
  beamType: {zh: '横梁类型', en: 'Beam Type', vi: 'Loại dầm', th: 'ประเภทคาน'},
  beamWidth: {zh: '横梁宽度', en: 'Beam Width', vi: 'Chiều rộng dầm', th: 'ความกว้างคาน'},
  bladeLength: {zh: '刀片长度', en: 'Blade Length', vi: 'Chiều dài lưỡi', th: 'ความยาวใบมีด'},
  bladeSpacing: {zh: '刀片间距', en: 'Blade Spacing', vi: 'Khoảng cách lưỡi', th: 'ระยะห่างใบมีด'},
  blastRating: {zh: '抗爆等级', en: 'Blast Rating', vi: 'Xếp hạng chống nổ', th: 'ระดับการต้านระเบิด'},
  bottomMeshOpening: {zh: '底层网孔', en: 'Bottom Mesh Opening', vi: 'Mắt lưới đáy', th: 'ขนาดตาข่ายด้านล่าง'},
  boundaryRope: {zh: '边界绳索', en: 'Boundary Rope', vi: 'Dây ranh giới', th: 'เชือกขอบเขต'},
  bracketType: {zh: '支架类型', en: 'Bracket Type', vi: 'Loại giá đỡ', th: 'ประเภทตัวยึด'},
  brakeElement: {zh: '制动元件', en: 'Brake Element', vi: 'Bộ phận phanh', th: 'อุปกรณ์เบรก'},
  breakingLoad: {zh: '断裂载荷', en: 'Breaking Load', vi: 'Tải trọng đứt', th: 'แรงแตกหัก'},
  cableConstruction: {zh: '缆绳结构', en: 'Cable Construction', vi: 'Cấu trúc cáp', th: 'โครงสร้างสายเคเบิล'},
  cableDiameter: {zh: '缆绳直径', en: 'Cable Diameter', vi: 'Đường kính cáp', th: 'เส้นผ่านศูนย์กลางสายเคเบิล'},
  cableMaterial: {zh: '缆绳材质', en: 'Cable Material', vi: 'Vật liệu cáp', th: 'วัสดุสายเคเบิล'},
  clips: {zh: '夹子', en: 'Clips', vi: 'Kẹp', th: 'คลิป'},
  coilLength: {zh: '卷长', en: 'Coil Length', vi: 'Chiều dài cuộn', th: 'ความยาวขด'},
  coilWeight: {zh: '卷重', en: 'Coil Weight', vi: 'Trọng lượng cuộn', th: 'น้ำหนักขด'},
  collapsedSize: {zh: '折叠尺寸', en: 'Collapsed Size', vi: 'Kích thước gấp gọn', th: 'ขนาดเมื่อพับ'},
  color: {zh: '颜色', en: 'Color', vi: 'Màu sắc', th: 'สี'},
  configuration: {zh: '配置', en: 'Configuration', vi: 'Cấu hình', th: 'การกำหนดค่า'},
  core: {zh: '芯材', en: 'Core', vi: 'Lõi', th: 'แกน'},
  coreMaterial: {zh: '芯材材质', en: 'Core Material', vi: 'Vật liệu lõi', th: 'วัสดุแกน'},
  coreWire: {zh: '芯线', en: 'Core Wire', vi: 'Dây lõi', th: 'ลวดแกน'},
  coreWireDiameter: {zh: '芯线直径', en: 'Core Wire Diameter', vi: 'Đường kính dây lõi', th: 'เส้นผ่านศูนย์กลางลวดแกน'},
  corrosionProtection: {zh: '防腐处理', en: 'Corrosion Protection', vi: 'Bảo vệ chống ăn mòn', th: 'การป้องกันสนิม'},
  coverageArea: {zh: '覆盖面积', en: 'Coverage Area', vi: 'Diện tích che phủ', th: 'พื้นที่ครอบคลุม'},
  crashRating: {zh: '防撞等级', en: 'Crash Rating', vi: 'Xếp hạng chống va chạm', th: 'ระดับการต้านการชน'},
  crimpType: {zh: '压边类型', en: 'Crimp Type', vi: 'Kiểu uốn', th: 'ประเภทการจีบ'},
  crowdPressureRating: {zh: '人群压力等级', en: 'Crowd Pressure Rating', vi: 'Xếp hạng áp lực đám đông', th: 'ระดับแรงดันฝูงชน'},
  edgeBinding: {zh: '边缘包边', en: 'Edge Binding', vi: 'Bọc cạnh', th: 'การเข้าเล่มขอบ'},
  edgeDetail: {zh: '边缘处理', en: 'Edge Detail', vi: 'Chi tiết cạnh', th: 'รายละเอียดขอบ'},
  energyCapacity: {zh: '能量吸收能力', en: 'Energy Capacity', vi: 'Khả năng hấp thụ năng lượng', th: 'ความจุพลังงาน'},
  fasteners: {zh: '紧固件', en: 'Fasteners', vi: 'Chốt', th: 'ตัวยึด'},
  feet: {zh: '支脚', en: 'Feet', vi: 'Chân đế', th: 'ฐานรอง'},
  ferruleMaterial: {zh: '套圈材质', en: 'Ferrule Material', vi: 'Vật liệu vòng đệm', th: 'วัสดุปลอกหุ้ม'},
  fillMaterial: {zh: '填充材料', en: 'Fill Material', vi: 'Vật liệu lấp đầy', th: 'วัสดุอุด'},
  finish: {zh: '表面处理', en: 'Finish', vi: 'Hoàn thiện', th: 'การเคลือบผิว'},
  foundationDepth: {zh: '基础深度', en: 'Foundation Depth', vi: 'Độ sâu móng', th: 'ความลึกฐานราก'},
  frontPanel: {zh: '前面板', en: 'Front Panel', vi: 'Tấm trước', th: 'แผงด้านหน้า'},
  galvanizing: {zh: '镀锌', en: 'Galvanizing', vi: 'Mạ kẽm', th: 'การชุบสังกะสี'},
  galvanizingMethod: {zh: '镀锌方式', en: 'Galvanizing Method', vi: 'Phương pháp mạ kẽm', th: 'วิธีการชุบสังกะสี'},
  geogridAperture: {zh: '土工格栅孔径', en: 'Geogrid Aperture', vi: 'Mắt lưới địa kỹ thuật', th: 'ขนาดช่องจีโอกริด'},
  geogridLayers: {zh: '土工格栅层数', en: 'Geogrid Layers', vi: 'Số lớp lưới địa', th: 'จำนวนชั้นจีโอกริด'},
  geogridStrength: {zh: '土工格栅强度', en: 'Geogrid Strength', vi: 'Độ bền lưới địa', th: 'ความแข็งแรงจีโอกริด'},
  geogridType: {zh: '土工格栅类型', en: 'Geogrid Type', vi: 'Loại lưới địa kỹ thuật', th: 'ประเภทจีโอกริด'},
  glassOption: {zh: '玻璃选项', en: 'Glass Option', vi: 'Tùy chọn kính', th: 'ตัวเลือกกระจก'},
  heightOptions: {zh: '高度选项', en: 'Height Options', vi: 'Tùy chọn chiều cao', th: 'ตัวเลือกความสูง'},
  innerGalvanizing: {zh: '内层镀锌', en: 'Inner Galvanizing', vi: 'Mạ kẽm bên trong', th: 'การชุบสังกะสีด้านใน'},
  innerSkin: {zh: '内层蒙皮', en: 'Inner Skin', vi: 'Lớp trong', th: 'ผิวด้านใน'},
  insertionLoss: {zh: '插入损耗', en: 'Insertion Loss', vi: 'Suy hao chèn', th: 'การสูญเสียการแทรก'},
  interlocking: {zh: '互锁', en: 'Interlocking', vi: 'Khóa liên động', th: 'การประสาน'},
  internalCells: {zh: '内部隔间', en: 'Internal Cells', vi: 'Ngăn trong', th: 'เซลล์ภายใน'},
  internalDiaphragms: {zh: '内部隔板', en: 'Internal Diaphragms', vi: 'Vách ngăn trong', th: 'แผ่นกั้นภายใน'},
  lacingWire: {zh: '扎丝', en: 'Lacing Wire', vi: 'Dây buộc', th: 'ลวดผูก'},
  lineWireCount: {zh: '经线数量', en: 'Line Wire Count', vi: 'Số dây dọc', th: 'จำนวนเส้นลวด'},
  lineWireDiameter: {zh: '经线直径', en: 'Line Wire Diameter', vi: 'Đường kính dây dọc', th: 'เส้นผ่านศูนย์กลางลวดแนวตั้ง'},
  mainWire: {zh: '主丝', en: 'Main Wire', vi: 'Dây chính', th: 'ลวดหลัก'},
  meshOpening: {zh: '网孔尺寸', en: 'Mesh Opening', vi: 'Kích thước mắt lưới', th: 'ขนาดช่องตาข่าย'},
  meshType: {zh: '网面类型', en: 'Mesh Type', vi: 'Loại lưới', th: 'ประเภทตาข่าย'},
  middleMeshOpening: {zh: '中层网孔', en: 'Middle Mesh Opening', vi: 'Mắt lưới giữa', th: 'ขนาดตาข่ายกลาง'},
  mountType: {zh: '安装类型', en: 'Mount Type', vi: 'Kiểu lắp', th: 'ประเภทการติดตั้ง'},
  netHeight: {zh: '网高', en: 'Net Height', vi: 'Chiều cao lưới', th: 'ความสูงตาข่าย'},
  netType: {zh: '网类型', en: 'Net Type', vi: 'Loại lưới', th: 'ประเภทตาข่าย'},
  nrc: {zh: '降噪系数', en: 'NRC', vi: 'Hệ số NRC', th: 'ค่า NRC'},
  openArea: {zh: '开孔率', en: 'Open Area', vi: 'Độ hở', th: 'พื้นที่เปิด'},
  outerSkin: {zh: '外层蒙皮', en: 'Outer Skin', vi: 'Lớp ngoài', th: 'ผิวด้านนอก'},
  panelLength: {zh: '屏体长度', en: 'Panel Length', vi: 'Chiều dài tấm', th: 'ความยาวแผง'},
  panelStrength: {zh: '面板强度', en: 'Panel Strength', vi: 'Độ bền tấm', th: 'ความแข็งแรงแผง'},
  panelThickness: {zh: '屏体厚度', en: 'Panel Thickness', vi: 'Độ dày tấm', th: 'ความหนาแผง'},
  plate: {zh: '板', en: 'Plate', vi: 'Tấm', th: 'แผ่น'},
  postSpacing: {zh: '立柱间距', en: 'Post Spacing', vi: 'Khoảng cách cột', th: 'ระยะห่างเสา'},
  postSystem: {zh: '立柱系统', en: 'Post System', vi: 'Hệ thống cột', th: 'ระบบเสา'},
  postType: {zh: '立柱类型', en: 'Post Type', vi: 'Loại cột', th: 'ประเภทเสา'},
  pvcCoating: {zh: 'PVC涂层', en: 'PVC Coating', vi: 'Lớp phủ PVC', th: 'การเคลือบ PVC'},
  pvcColors: {zh: 'PVC颜色', en: 'PVC Colors', vi: 'Màu PVC', th: 'สี PVC'},
  ringDiameter: {zh: '环径', en: 'Ring Diameter', vi: 'Đường kính vòng', th: 'เส้นผ่านศูนย์กลางแหวน'},
  ringWire: {zh: '环丝', en: 'Ring Wire', vi: 'Dây vòng', th: 'ลวดแหวน'},
  rollWidth: {zh: '卷宽', en: 'Roll Width', vi: 'Chiều rộng cuộn', th: 'ความกว้างม้วน'},
  selvageType: {zh: '锁边类型', en: 'Selvage Type', vi: 'Loại viền', th: 'ประเภทขอบผ้า'},
  selvageWire: {zh: '锁边丝', en: 'Selvage Wire', vi: 'Dây viền', th: 'ลวดขอบ'},
  serviceLife: {zh: '使用寿命', en: 'Service Life', vi: 'Tuổi thọ', th: 'อายุการใช้งาน'},
  singleWireBreakingLoad: {zh: '单丝断裂载荷', en: 'Single Wire Breaking Load', vi: 'Tải trọng đứt dây đơn', th: 'แรงแตกหักของลวดเดี่ยว'},
  stacking: {zh: '堆叠方式', en: 'Stacking', vi: 'Cách xếp chồng', th: 'การวางซ้อน'},
  stayWireDiameter: {zh: '拉线直径', en: 'Stay Wire Diameter', vi: 'Đường kính dây giằng', th: 'เส้นผ่านศูนย์กลางลวดค้ำ'},
  stc: {zh: '隔声等级', en: 'STC', vi: 'Cấp cách âm STC', th: 'ค่า STC'},
  steelPanel: {zh: '钢板面板', en: 'Steel Panel', vi: 'Tấm thép', th: 'แผงเหล็ก'},
  stoneFillSize: {zh: '填石粒径', en: 'Stone Fill Size', vi: 'Kích thước đá lấp', th: 'ขนาดหินถม'},
  systemType: {zh: '系统类型', en: 'System Type', vi: 'Loại hệ thống', th: 'ประเภทระบบ'},
  topDesign: {zh: '顶部设计', en: 'Top Design', vi: 'Thiết kế đỉnh', th: 'การออกแบบด้านบน'},
  topMeshOpening: {zh: '顶层网孔', en: 'Top Mesh Opening', vi: 'Mắt lưới trên', th: 'ขนาดตาข่ายด้านบน'},
  topRail: {zh: '顶部横梁', en: 'Top Rail', vi: 'Ray trên', th: 'รางด้านบน'},
  totalDiameter: {zh: '总直径', en: 'Total Diameter', vi: 'Tổng đường kính', th: 'เส้นผ่านศูนย์กลางรวม'},
  totalWeight: {zh: '总重', en: 'Total Weight', vi: 'Tổng trọng lượng', th: 'น้ำหนักรวม'},
  transparentPanel: {zh: '透明面板', en: 'Transparent Panel', vi: 'Tấm trong suốt', th: 'แผงโปร่งใส'},
  twistDirection: {zh: '扭转方向', en: 'Twist Direction', vi: 'Hướng xoắn', th: 'ทิศทางการบิด'},
  twistType: {zh: '扭转类型', en: 'Twist Type', vi: 'Kiểu xoắn', th: 'ประเภทการบิด'},
  unitWeight: {zh: '单位重量', en: 'Unit Weight', vi: 'Trọng lượng đơn vị', th: 'น้ำหนักต่อหน่วย'},
  vehicleImpactRating: {zh: '车辆撞击等级', en: 'Vehicle Impact Rating', vi: 'Xếp hạng va chạm xe', th: 'ระดับการชนของยานพาหนะ'},
  vibrationCycles: {zh: '振动循环', en: 'Vibration Cycles', vi: 'Chu kỳ rung', th: 'รอบการสั่นสะเทือน'},
  visualTransparency: {zh: '视觉通透率', en: 'Visual Transparency', vi: 'Độ trong suốt', th: 'ความโปร่งใส'},
  volume: {zh: '体积', en: 'Volume', vi: 'Thể tích', th: 'ปริมาตร'},
  wavePattern: {zh: '波形', en: 'Wave Pattern', vi: 'Kiểu sóng', th: 'รูปแบบคลื่น'},
  weldStrength: {zh: '焊接强度', en: 'Weld Strength', vi: 'Độ bền mối hàn', th: 'ความแข็งแรงรอยเชื่อม'},
  weldingMethod: {zh: '焊接方式', en: 'Welding Method', vi: 'Phương pháp hàn', th: 'วิธีการเชื่อม'},
  windRating: {zh: '抗风等级', en: 'Wind Rating', vi: 'Xếp hạng chịu gió', th: 'ระดับการต้านลม'},
  wireCoating: {zh: '丝材涂层', en: 'Wire Coating', vi: 'Lớp phủ dây', th: 'การเคลือบลวด'},
  wireTensileStrength: {zh: '丝材抗拉强度', en: 'Wire Tensile Strength', vi: 'Độ bền kéo của dây', th: 'แรงดึงของลวด'},
  zincCoating: {zh: '锌层重量', en: 'Zinc Coating', vi: 'Lớp mạ kẽm', th: 'การเคลือบสังกะสี'},
  // 石笼网收敛为 3 款后，PVC 覆塑不再是独立产品，而是石笼箱规格里的一项可选表面处理
  surfaceOptions: {zh: '表面处理选项', en: 'Surface Options', vi: 'Tùy chọn bề mặt', th: 'ตัวเลือกการเคลือบผิว'},
  // ── Chinese key aliases (direct mapping for zh-specs) ──
  '丝径': {zh: '丝径', en: 'Wire Diameter', vi: 'Đường kính dây', th: 'เส้นผ่านศูนย์กลางลวด'},
  '单丝断裂载荷': {zh: '单丝断裂载荷', en: 'Single Wire Breaking Load', vi: 'Tải trọng đứt dây đơn', th: 'แรงแตกหักของลวดเดี่ยว'},
  '基础深度': {zh: '基础深度', en: 'Foundation Depth', vi: 'Độ sâu móng', th: 'ความลึกฐานราก'},
  '抗拉强度': {zh: '抗拉强度', en: 'Tensile Strength', vi: 'Độ bền kéo', th: 'แรงดึง'},
  '材质': {zh: '材质', en: 'Material', vi: 'Vật liệu', th: 'วัสดุ'},
  '焊接方式': {zh: '焊接方式', en: 'Welding Method', vi: 'Phương pháp hàn', th: 'วิธีการเชื่อม'},
  '立柱系统': {zh: '立柱系统', en: 'Post System', vi: 'Hệ thống cột', th: 'ระบบเสา'},
  '网孔': {zh: '网孔', en: 'Mesh Aperture', vi: 'Mắt lưới', th: 'ขนาดตาข่าย'},
  '表面处理': {zh: '表面处理', en: 'Surface Treatment', vi: 'Xử lý bề mặt', th: 'การเคลือบผิว'},
  '视觉通透率': {zh: '视觉通透率', en: 'Visual Transparency', vi: 'Độ trong suốt', th: 'ความโปร่งใส'},
  '重量': {zh: '重量', en: 'Weight', vi: 'Trọng lượng', th: 'น้ำหนัก'},
  '锌层重量': {zh: '锌层重量', en: 'Zinc Coating', vi: 'Lớp mạ kẽm', th: 'การเคลือบสังกะสี'},
  '面板尺寸': {zh: '面板尺寸', en: 'Panel Size', vi: 'Kích thước tấm', th: 'ขนาดแผง'},
  '面板强度': {zh: '面板强度', en: 'Panel Strength', vi: 'Độ bền tấm', th: 'ความแข็งแรงแผง'},
};

// 采购信息字段：不进技术规格表，改由侧栏 Ordering 区块单独呈现
const ORDER_KEYS = ['leadTime', 'loadingQty', 'packaging'];

// 应用场景导语：说清这类场地对产品的共同技术要求，
// 否则「应用领域」只是一排地名标签，对选型没有帮助。
// 只写中英两版，vi/th 回退英文——这几段是技术判断，翻译失准比不翻更糟。
const applicationIntros: Record<string, Record<string, string>> = {
  'noise-barrier': {
    en: 'Every site listed here shares three constraints: continuous traffic or machine load, wind pressure set by local code, and an acoustic target the authority will measure after installation. Panels are selected by insertion loss, NRC and wind load rating — panel size alone tells you nothing about whether the wall will pass.',
    zh: '以上场地的共同约束有三条：连续的交通或设备荷载、当地规范规定的风压、以及安装后主管部门会实测的降噪目标。选板看插入损失、吸声系数和风荷载等级——只看尺寸判断不了一堵墙能不能通过验收。',
  },
  fence: {
    en: 'These sites are listed for one reason: someone will try to get through. Aperture size and wire diameter decide how long that takes; post spacing and coating class decide how long the fence survives the site. Both matter more than panel height.',
    zh: '这些场地的共同点是：一定有人会试图翻越。网孔和丝径决定能挡住多久，立柱间距和镀层等级决定围栏能在现场撑多久。这两个数字比板高更重要。',
  },
  'wire-mesh': {
    en: 'Wire mesh is bought by the roll and specified by three numbers: aperture, wire diameter and coating mass. Wrong coating fails in two years on a coastal site; wrong aperture fails inspection outright. Everything else is secondary.',
    zh: '丝网按卷采购，选型只看三个数：网孔、丝径、镀层重量。镀层选错，沿海场地两年就锈穿；网孔选错，验收直接不过。其余参数都是次要的。',
  },
  gabion: {
    en: 'Gabion structures are judged by what happens in year fifteen, not year one. Zinc coating mass, wire tensile strength and stone grading decide that. Two walls that look identical on day one can differ by twenty years of service life.',
    zh: '石笼结构看的是第十五年，不是第一年。锌层重量、钢丝抗拉强度和填石级配决定这一点。外观一模一样的两道石笼墙，服役年限可能差二十年。',
  },
  'slope-protection': {
    en: 'Rockfall systems are rated by energy capacity in kilojoules, not by mesh size. The rating has to match the block size and fall height on your slope; an undersized barrier deforms and never recovers, an oversized one wastes budget on anchors.',
    zh: '落石防护系统按能量等级（千焦）选型，不看网面尺寸。等级必须匹配坡面的落石块径和跌落高度——选小了拦不住且不可恢复，选大了白花钱在锚杆上。',
  },
};

// Normalize Chinese spec keys to English keys for label lookup
const zhKeyToEnKey: Record<string, string> = {
  '丝径': 'wireDiameter',
  '单丝断裂载荷': 'singleWireBreakingLoad',
  '基础深度': 'foundationDepth',
  '抗拉强度': 'tensileStrength',
  '材质': 'material',
  '焊接方式': 'weldingMethod',
  '立柱系统': 'postSystem',
  '网孔': 'meshAperture',
  '表面处理': 'surfaceTreatment',
  '视觉通透率': 'visualTransparency',
  '重量': 'weight',
  '锌层重量': 'zincCoating',
  '面板尺寸': 'panelSize',
  '面板强度': 'panelStrength',
  // 声屏障：specifications_zh 有两套键名——highway 那款沿用英文键，
  // 其余 8 款是中文键。不补这张表，中文页只认 panelHeight/nrc/stc，
  // 取不到值就退化成一两张卡（fully-enclosed 曾只剩 MOQ + 交期）。
  '面板高度': 'panelHeight',
  '面板宽度': 'panelWidth',
  '面板厚度': 'panelThickness',
  '罩体高度': 'enclosureHeight',
  '罩体跨度': 'enclosureSpan',
  '外皮': 'outerSkin',
  '内皮': 'innerSkin',
  '芯材': 'core',
  'NRC': 'nrc',
  'STC': 'stc',
  '插入损失': 'insertionLoss',
  '防火等级': 'fireRating',
  '镀锌层': 'zincCoating',
  '立柱': 'postType',
  '侧墙': 'sideWall',
  '屋顶': 'roof',
  '透光率': 'lightTransmission',
  '弯曲半径': 'curveRadius',
  '标准': 'standard',
};

interface ProductDetailPageProps {
  params: Promise<{locale: string; slug: string}>;
}

/**
 * 关掉按需生成：只有 generateStaticParams 里列出的 slug 才存在，其余一律真 404。
 *
 * 不加这一行时，Next 会为未知 slug 现场渲染一次 not-found，并把这次渲染结果
 * 按 ISR 缓存成 200 —— 就是「软 404」：状态码 200、内容却是 404 页，
 * Google 会把它当有效页面反复抓取（页内虽已 noindex，但白白消耗抓取预算）。
 *
 * 代价：新增产品必须重新 build 才可访问。本项目本来就是「改 DB → npm run build → 重启」
 * 的发布模型（SSG 读构建时数据），所以没有额外约束。
 */
export const dynamicParams = false;

export async function generateStaticParams() {
  const catalog = await getCatalog({ light: true });
  // 守卫：后端不可达时 getCatalog() 会静默返回空数组，过去会导致"构建成功但 0 个产品页"，
  // 部署后全站退化为按需渲染且无人察觉。这里改为显式失败，让部署脚本中止。
  // 确需无数据构建（如纯前端预览）时，设置 ALLOW_EMPTY_CATALOG=1。
  if (catalog.products.length === 0 && process.env.ALLOW_EMPTY_CATALOG !== '1') {
    throw new Error(
      '[build] /api/catalog 返回 0 个产品：后端不可达或数据为空。' +
      '已中止构建以避免发布一个没有产品页的站点。' +
      '（确认要空构建请设置 ALLOW_EMPTY_CATALOG=1）',
    );
  }
  const slugs = catalog.products.map(p => p.slug);
  const params: {locale: string; slug: string}[] = [];
  // 只用全量语种：ms / ar 是试水语种，没有产品页译文，
  // 这些路径由 proxy 308 到 /en，不必浪费构建时间生成占位页
  const locales = fullLocales;
  for (const locale of locales) {
    for (const slug of slugs) {
      params.push({locale, slug});
    }
  }
  return params;
}

export async function generateMetadata({params}: ProductDetailPageProps): Promise<Metadata> {
  const {locale, slug} = await params;
  const product = await getProduct(slug);
  // 这里必须 notFound()，不能只返回一个 "Product Not Found" 的标题：
  // 页面组件里的 notFound() 发生在流式渲染开始之后，Next 对「流式响应」固定返回
  // 200（官方文档 not-found.js §Status Codes），结果就是一个标题写着"找不到产品"
  // 却返回 200 的软 404。放到 generateMetadata 里抛出，响应还没开始流，才能拿到真 404。
  if (!product) notFound();

  const name = product.names[locale] || product.names.en || '';
  // GEO: prefer seoTitle (question-style) for meta title
  const seoTitle = product.seoTitle?.[locale] || product.seoTitle?.en || '';
  // 后台导入的 seo_title 常带自己的品牌尾巴（… | Angu / … | 安固），
  // 这里再拼一次就成了「… | Angu | Angu Wire Mesh」。先剥掉再统一拼。
  const metaTitle = stripBrandSuffix(seoTitle) || name;
  // 品牌尾巴统一用短形「| Angu」：全站品类页也是这个写法，
  // 且能保证「标题本体 + 尾巴」落在 60 字符内（CSV 里就是按含尾巴算的长）。
  const brandSuffix = locale === 'zh' ? '安固' : 'Angu';
  // GEO: prefer seoDescription (product-specific) over shortDescriptions
  const seoDesc = product.seoDescription?.[locale] || product.seoDescription?.en || '';
  const desc = seoDesc || product.shortDescriptions[locale] || product.shortDescriptions.en || '';
  const keywords = product.seoKeywords?.[locale] || product.seoKeywords?.en || '';

  return generatePageMeta('products', locale, `/${locale}/products/${slug}`, {
    title: `${metaTitle} | ${brandSuffix}`,
    description: desc,
    ...(keywords ? { keywords } : {}),
    image: product.images?.[0],
    // 有逐图 alt 时用它描述首图（分享卡片与读屏都吃这个字段），否则回退标题
    ...(product.imageAlts?.[locale]?.[0] || product.imageAlts?.en?.[0]
      ? { imageAlt: product.imageAlts?.[locale]?.[0] || product.imageAlts?.en?.[0] }
      : {}),
  });
}

export default async function ProductDetailPage({params}: ProductDetailPageProps) {
  const {locale, slug} = await params;
  const product = await getProduct(slug);

  if (!product) notFound();

  const name = product.names[locale] || product.names.en || '';
  // GEO-friendly: use seoTitle as display title (question-style) if available
  // h1 不承载品牌尾巴：品牌是 <title> 的事，h1 该留给产品词本身。
  // 后台 seo_title 里普遍带着「… | Angu」，直接输出会让 h1 变成
  // "Welded Wire Mesh 50mm — 50mm, reinforcement | Angu" 这种堆砌。
  const rawDisplayTitle = product.seoTitle?.[locale] || product.seoTitle?.en || name;
  const displayTitle = stripBrandSuffix(rawDisplayTitle) || name;
  const shortDesc = product.shortDescriptions[locale] || product.shortDescriptions.en || '';
  const fullDesc = product.fullDescriptions[locale] || product.fullDescriptions.en || '';
  // specs: pick the language-specific override if available, fallback en
  const specsLocale = locale === 'zh' ? 'specifications_zh' : locale === 'vi' ? 'specifications_vi' : locale === 'th' ? 'specifications_th' : 'specifications';
  const specs = (product[specsLocale] && Object.keys(product[specsLocale]).length > 0)
    ? product[specsLocale]
    : product.specifications;
  // applications: pick the language-specific override if available, fallback en
  const appsLocale = locale === 'zh' ? 'applications_zh' : locale === 'vi' ? 'applications_vi' : locale === 'th' ? 'applications_th' : 'applications';
  const applications = (product[appsLocale] && product[appsLocale].length > 0)
    ? product[appsLocale]
    : product.applications;

  // 采购信息从规格里拆出来单独成块：
  // 技术规格回答「能不能用」，采购信息回答「怎么买、多久到、一个柜装多少」。
  // 混在一张表里，采购要滚到第 15 行才看到 MOQ，装柜量更是没有位置放。
  const specRecord = specs as Record<string, string>;

  // ── 顶部 4 个关键指标 ──
  // 右栏原来挂着一张 6 项简表，与正文 Markdown 的完整参数表（8–15 行）撞车：
  // 同一页两组参数、两个 H2 只差一个 s（Specification / Specifications）、
  // 同一个零件两种叫法（Traffic face / Outer Skin），且简版比详版少了一半字段。
  // 改成「顶部 4 个决策指标 + 正文一处完整表」，速览在前、详情在后，不再重复。
  // 声学值不能硬编码 STC：透明板只有 STC、全封闭只有 NRC+插入损失、桥梁屏把
  // NRC/STC 写在复合字段里，所以按 nrc → stc → insertionLoss → 正则兜底 逐级取。
  // 卡片只有 1/4 屏宽：高度多档要压成区间（2.0m, 2.5m, 3.0m → 2.0–3.0m），
  // NRC 带括号注释的取首值（0.90 (rail grade) → 0.90），否则一律换行撑高。
  const compactSizes = (v: string): string => {
    const nums = v.match(/[\d.]+/g);
    if (nums && nums.length >= 2 && v.includes(',')) return `${nums[0]}–${nums[nums.length - 1]}m`;
    return v;
  };
  // 取值要兼容两套键名：zh 页可能是 panelHeight，也可能是「面板高度」。
  // 直接读 specRecord[enKey] 会让 8 款中文页取不到声学值，卡片退化成两张。
  const specGet = (enKey: string): string => {
    if (specRecord[enKey]) return specRecord[enKey];
    const zhKey = Object.keys(zhKeyToEnKey).find((z) => zhKeyToEnKey[z] === enKey);
    return (zhKey && specRecord[zhKey]) || '';
  };
  const metricHeight = compactSizes(specGet('panelHeight') || specGet('enclosureHeight'));
  const metricAcoustic = (() => {
    // NRC 值带注释（"0.90 (rail grade)" / "0.90（铁路级）"），只留前面的数字
    const nrc = specGet('nrc').trim().match(/^[\d.]+/)?.[0] || '';
    const stc = specGet('stc').trim();
    if (nrc && stc) return `NRC ${nrc} · STC ${stc}`;
    if (nrc) return `NRC ${nrc}`;
    if (stc) return `STC ${stc}`;
    const il = specGet('insertionLoss');
    if (il) return il;
    for (const v of Object.values(specRecord)) {
      const m = /NRC\s*([\d.]+)[^\d]{1,12}STC\s*([\d.]+)/i.exec(String(v || ''));
      if (m) return `NRC ${m[1]} · STC ${m[2]}`;
    }
    return '';
  })();
  // 交期与右栏 Ordering 同源（specs.leadTime），保证两处不会打架。
  // 原文单位随语种变（en "20-30 days" / zh "20-30 天" / vi-th 沿用英文），
  // 卡片按当前语种重拼单位，所以这里只抠数字区间，别直接字符串去单位——
  // 否则中文页会变成「10-20 天 天」。
  const leadDigits = specGet('leadTime').match(/\d+(?:\.\d+)?(?:\s*[-–]\s*\d+(?:\.\d+)?)?/)?.[0] || '';
  const metricLead = leadDigits ? (locale === 'zh' ? `${leadDigits} 天` : `${leadDigits} days`) : '';
  const metricMoq = product.moq ? `${product.moq} m²` : '';
  const keyMetrics = [
    {label: locale === 'zh' ? '高度' : locale === 'vi' ? 'Chiều cao' : locale === 'th' ? 'ความสูง' : 'Height', value: metricHeight},
    {label: locale === 'zh' ? '声学性能' : locale === 'vi' ? 'Tiêu âm' : locale === 'th' ? 'ประสิทธิภาพเสียง' : 'Acoustic', value: metricAcoustic},
    {label: 'MOQ', value: metricMoq},
    {label: locale === 'zh' ? '交期' : locale === 'vi' ? 'Thời gian giao' : locale === 'th' ? 'ระยะเวลาส่งมอบ' : 'Lead time', value: metricLead},
  ].filter((m) => m.value);

  // 只对声屏障启用「顶部指标卡 + 正文一处完整表」：
  // 声屏障 specs 有 panelHeight / nrc / stc，四张卡都能填满；
  // 丝网、围栏、石笼用的是 meshAperture / dimensions / panelSize，
  // 套同一套字段只能填出「MOQ + 交期」两张卡，反而比原右栏表信息更少。
  // 其余品类保留原来的右栏规格表，等各自的关键字段定下来再切。
  const useKeyMetrics = product.categorySlug === 'noise-barrier' && keyMetrics.length >= 3;
  // 非指标卡模式下仍需要规格表，采购信息字段不进表（交给 Ordering 区块）
  const techSpecs = Object.entries(specRecord).filter(([k]) => !ORDER_KEYS.includes(k));

  const appIntro = applicationIntros[product.categorySlug];
  const appIntroText = appIntro ? appIntro[locale] || appIntro.en : '';

  // 相关产品：按采购场景配对（规则见 lib/related-products.ts），
  // 不再是「同品类按 sort_weight 取前 4」——那样声屏障 9 款互相推的永远是同一批。
  // 只渲染 ProductCard，轻字段够用。
  const catalog = await getCatalog({ light: true });
  const allProducts = catalog.products;
  const relatedProducts = pickRelatedProducts(product, allProducts);

  // Find category name for breadcrumb
  // 后端 categories 只返回一级品类，二级在 children 里，必须摊平后再查，
  // 否则石笼网 / 边坡防护的产品页会拿不到品类名，面包屑直接掉一级。
  const catMap = categoryMap(catalog.categories);
  const category = catMap[product.categorySlug];
  const categoryName = category?.names[locale] || category?.names.en || product.categorySlug;

  // 二级品类在面包屑里多一跳父级（产品 → 石笼网 → 自然灾害防护网）
  const parentSlug = CATEGORY_PARENT[product.categorySlug];
  const parentName = parentSlug
    ? catMap[parentSlug]?.names[locale] || catMap[parentSlug]?.names.en || parentSlug
    : '';

  // Product-specific FAQs — 数据源唯一：全部来自后台/数据库（36/36 产品已覆盖）
  const productFaqs = product.faq?.[locale] || product.faq?.en || [];

  // ── 延伸阅读：产品 → 博客的反向内链 ──
  // 产品页是全站权重最高的商业页，上一个版本一条通往长文的链接都没有。
  // 这里按 blog-product-links 的反向索引取文章；没有对应文章的 21 个产品
  // 直接不渲染该区块，不留空壳。
  let relatedReading: {slug: string; title: string; href: string}[] = [];
  const relatedPostSlugs = getProductRelatedPosts(product.slug);
  if (relatedPostSlugs.length > 0) {
    try {
      const allPosts = await getBlogPosts();
      relatedReading = relatedPostSlugs
        .map((postSlug) => allPosts.find((p) => p.slug === postSlug && p.status === 'published'))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .map((p) => {
          const postTitle =
            locale === 'zh' ? p.title_zh
            : locale === 'vi' ? p.title_vi || p.title_en
            : locale === 'th' ? p.title_th || p.title_en
            : p.title_en;
          // 该语种没有真实译文时，链到英文原版而不是渲染混合语言页
          const href = hasBlogTranslation(p, locale)
            ? `/${locale}/blog/${p.slug}`
            : `/en/blog/${p.slug}`;
          return {slug: p.slug, title: postTitle, href};
        });
    } catch {
      relatedReading = [];
    }
  }

  const baseUrl = 'https://www.angumesh.com';

  // ── JSON-LD: Thing (B2B — no e-commerce pricing, not a merchant site) ──
  const productImages = (product.images || []).map(img => `${baseUrl}${img}`);

  // Extract material from specs for `material` field
  const material = product.specifications?.material || product.specifications_zh?.material || '';

  // ── JSON-LD: Product ──
  // B2B 询盘制没有公开标价，但仍必须用 Product 而非 Thing：
  // 只有 Product 才能让搜索引擎与 AI 建立"产品实体"，Thing 只是最泛化的占位类型，
  // 拿不到任何富媒体资格、也进不了产品知识图谱。
  // 合规底线：无真实评价数据，故不输出 aggregateRating（虚构评分违反 Google 政策）。
  const specLabelOf = (key: string): string =>
    specLabels[key]?.[locale] ||
    specLabels[key]?.en ||
    specLabels[zhKeyToEnKey[key]]?.[locale] ||
    specLabels[zhKeyToEnKey[key]]?.en ||
    key.replace(/([A-Z])/g, ' $1').replace(/^./, (s: string) => s.toUpperCase()).trim();

  const specProperties = Object.entries(specs || {})
    .filter(([, v]) => typeof v === 'string' && v.trim().length > 0)
    .slice(0, 20)
    .map(([k, v]) => ({
      '@type': 'PropertyValue',
      name: specLabelOf(k),
      value: String(v).trim(),
    }));

  const productLD: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    // 正文是 Markdown：直接 slice 会把 "## Why this panel"、"**"、"|" 带进富结果，
    // Google 抓到的就是一堆井号和星号。结构化数据必须是纯文本，这里先剥标记再截断。
    description: plainText(fullDesc, 320) || shortDesc,
    url: `${baseUrl}/${locale}/products/${product.slug}`,
    ...(product.sku ? { sku: product.sku } : {}),
    category:
      GOOGLE_CATEGORY_BY_PRODUCT[product.slug] ||
      GOOGLE_CATEGORY[product.categorySlug] ||
      'Hardware > Building Materials',
    brand: { '@type': 'Brand', name: 'Angu Wire Mesh' },
    // 用 @id 引用 layout 里那唯一一个 Organization 节点，不再内联一份同义实体
    manufacturer: { '@id': 'https://www.angumesh.com/#organization' },
  };
  if (productImages.length > 0) {
    productLD.image = productImages;
  }
  if (material) {
    productLD.material = material;
  }
  if (specProperties.length > 0) {
    productLD.additionalProperty = specProperties;
  }
  // 有公开指导价才输出 Offer；无价则整体省略（Product 本身依然有效）
  if (typeof product.priceUsd === 'number' && product.priceUsd > 0) {
    const unit = priceUnit(product.priceRemark) || 'unit';
    // 区间口径：lowPrice 与页面可见挂牌价一致（起订配置），highPrice 见 priceRange 注释。
    const {low: priceLow, high: priceHigh, count: offerCount} = priceRange(product.priceUsd, product.priceRemark);
    const leadTime = leadTimeRange(product.leadTimeDays);
    productLD.offers = {
      // 只有一个价时输出 Offer（price），有两个以上真实报价时才是 AggregateOffer。
      // AggregateOffer 的规格要求 lowPrice / highPrice 同时存在，低高相同虽然合法，
      // 但富结果会渲染成「$21.00 - $21.00」这种一看就是凑出来的区间。
      ...(priceLow === priceHigh
        ? {'@type': 'Offer' as const, price: priceLow, priceCurrency: 'USD'}
        : {'@type': 'AggregateOffer' as const, lowPrice: priceLow, highPrice: priceHigh, offerCount, priceCurrency: 'USD'}),
      // 单价单位（m² / panel / roll …）必须显式声明，否则 AI 只能读到「$100」，
      // 无法回答「多少钱一平米」这类采购问题。
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: priceLow,
        priceCurrency: 'USD',
        unitText: unit,
        referenceQuantity: {'@type': 'QuantitativeValue', value: 1, unitText: unit},
      },
      // Google 只认固定枚举（InStock / BackOrder / PreOrder / OutOfStock 等），
      // MadeToOrder 是 schema.org 枚举但不在 Google 映射表里，等于没写。
      //
      // 用 InStock 而不是 BackOrder：BackOrder 在部分展示场景会被读成「缺货待补」，
      // 而这些产品是接单生产、随时可接单，只是排产 10–45 天。
      // 「可售 + 交期长」由下面的 deliveryLeadTime 表达，那才是准确的信息——
      // 用 BackOrder 表达交期，等于用一个错误的库存状态去传递一个正确的事实。
      availability: 'https://schema.org/InStock',
      businessFunction: 'http://purl.org/goodrelations/v1#Sell',
      // 交期口径：自定金到账起算，取该产品正文/FAQ 里的标准→定制区间。
      // 这段会进 Google 的 Product 富媒体结果，写错等于对外承诺另一个交期，
      // 所以不能全站写死一个数字（此前是 20 天，与 5-10 / 20-35 天的产品全部打架）。
      deliveryLeadTime: {
        '@type': 'QuantitativeValue',
        minValue: leadTime.min,
        maxValue: leadTime.max,
        unitCode: 'DAY',
      },
      url: `${baseUrl}/${locale}/products/${product.slug}`,
      ...(product.moq
        ? {
            eligibleQuantity: {
              '@type': 'QuantitativeValue',
              minValue: product.moq,
              unitText: unit === 'unit' ? (product.priceRemark || 'unit') : unit,
            },
          }
        : {}),
      seller: {'@id': 'https://www.angumesh.com/#organization'},
    };
  }

  // ── JSON-LD: BreadcrumbList (with product) ──
  // 层级与可见面包屑严格一致：二级品类的产品多一跳父级
  const crumbItems = [
    { name: locale === 'zh' ? '首页' : locale === 'vi' ? 'Trang chủ' : locale === 'th' ? 'หน้าแรก' : 'Home', item: `${baseUrl}/${locale}` },
    { name: locale === 'zh' ? '产品中心' : locale === 'vi' ? 'Sản phẩm' : locale === 'th' ? 'สินค้า' : 'Products', item: `${baseUrl}/${locale}/products` },
    ...(parentSlug ? [{ name: parentName, item: `${baseUrl}/${locale}/${parentSlug}` }] : []),
    { name: categoryName, item: `${baseUrl}` + categoryHref(locale, product.categorySlug) },
    { name, item: `${baseUrl}/${locale}/products/${product.slug}` },
  ];
  const breadcrumbLD = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbItems.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
  };

  // ── JSON-LD: FAQPage (product-specific) ──
  const faqLD = productFaqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: productFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  } : null;

  const detailJsonLd = [productLD, breadcrumbLD, ...(faqLD ? [faqLD] : [])];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(detailJsonLd) }}
      />

      {/* Breadcrumb
          移动端只保留「分类 / 当前页」两级：完整四级在 390px 下会折成 3–4 行
          （实测 85px 高），把首屏整块吃掉。桌面 sm 以上照旧全显。 */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="text-sm text-slate-500 flex items-center gap-2 whitespace-nowrap min-w-0" aria-label="Breadcrumb">
            <Link href={`/${locale}`} className="hidden sm:inline hover:text-blue-600 transition-colors">{locale === 'zh' ? '首页' : locale === 'vi' ? 'Trang chủ' : locale === 'th' ? 'หน้าแรก' : 'Home'}</Link>
            <span className="hidden sm:inline">/</span>
            <Link href={`/${locale}/products`} className="hidden sm:inline hover:text-blue-600 transition-colors">{locale === 'zh' ? '产品' : locale === 'vi' ? 'Sản phẩm' : locale === 'th' ? 'สินค้า' : 'Products'}</Link>
            <span className="hidden sm:inline">/</span>
            {parentSlug && (
              <>
                {/* 父级同样只在桌面显示：移动端维持「分类 / 当前页」两级，避免折行吃首屏 */}
                <Link href={`/${locale}/${parentSlug}`} className="hidden sm:inline hover:text-blue-600 transition-colors">{parentName}</Link>
                <span className="hidden sm:inline">/</span>
              </>
            )}
            <Link href={categoryHref(locale, product.categorySlug)} className="shrink-0 hover:text-blue-600 transition-colors">{categoryName}</Link>
            <span className="shrink-0">/</span>
            <span className="text-slate-900 truncate min-w-0">{name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Product Title (H1) — uses question-style SEO title for GEO */}
        <div className="mb-4">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">{displayTitle}</h1>
          {displayTitle !== name && (
            <p className="text-sm text-slate-400 mt-1">{name}</p>
          )}
        </div>

        {/* Key metrics — 四个决定询盘的数：高度、声学、起订量、交期。
            完整工程参数在正文「Product Description」里的 Specification 表，这里不重复。
            只对声屏障启用（见 useKeyMetrics 注释），其他品类走右栏规格表。 */}
        {useKeyMetrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {keyMetrics.map((m) => (
              <div key={m.label} className="bg-white rounded-xl border border-slate-100 px-4 py-3 shadow-sm">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">{m.label}</div>
                <div className="text-[15px] font-semibold text-slate-900 mt-1 leading-snug">{m.value}</div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Image + Description */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <ProductGallery
              images={product.images}
              name={name}
              alts={product.imageAlts?.[locale] || product.imageAlts?.en}
            />

            {/* Short Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-3">{locale === 'zh' ? '产品概述' : locale === 'vi' ? 'Tổng quan' : locale === 'th' ? 'ภาพรวม' : 'Overview'}</h2>
              <p className="text-slate-600 leading-relaxed">{shortDesc}</p>
            </div>

            {/* Full Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-4">{locale === 'zh' ? '产品描述' : locale === 'vi' ? 'Mô tả sản phẩm' : locale === 'th' ? 'คำอธิบายสินค้า' : 'Product Description'}</h2>
              <div className="text-slate-700 leading-relaxed max-w-none">
                {renderMarkdown(fullDesc)}
              </div>
            </div>

            {/* Applications */}
            {applications.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-3">{locale === 'zh' ? '应用领域' : locale === 'vi' ? 'Ứng dụng' : locale === 'th' ? 'การประยุกต์ใช้' : 'Applications'}</h2>
                {appIntroText && (
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{appIntroText}</p>
                )}
                <div className="flex flex-wrap gap-2">
                  {applications.map((app, i) => (
                    <span
                      key={i}
                      className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Inquiry Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24 space-y-6">
              {/* Title */}
              <div className="overflow-hidden">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                    {locale === 'zh' ? '型号' : locale === 'vi' ? 'Mã SP' : locale === 'th' ? 'รหัสสินค้า' : 'SKU'}: {product.sku}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 leading-snug" title={name}>{name}</h2>
              </div>

              <p className={`text-slate-600 text-sm leading-relaxed${useKeyMetrics ? '' : ' border-b pb-6'}`}>
                {shortDesc}
              </p>

              {/* 声屏障之外仍走原来的右栏规格表：它们的 specs 没有 nrc/stc，
                  套指标卡只剩「MOQ + 交期」两项，信息量反而不如这张表。
                  声屏障那张已换成页面顶部的 4 个指标卡（避免与正文完整参数表撞车）。 */}
              {!useKeyMetrics && (
                <div>
                  <h2 className="text-base font-semibold text-slate-900 mb-3">{locale === 'zh' ? '技术规格' : locale === 'vi' ? 'Thông số kỹ thuật' : locale === 'th' ? 'ข้อมูลจำเพาะ' : 'Specifications'}</h2>
                  <table className="w-full text-sm table-fixed">
                    <caption className="sr-only">{locale === 'zh' ? `${name} 技术规格参数表` : locale === 'vi' ? `${name} Bảng thông số kỹ thuật` : locale === 'th' ? `${name} ตารางข้อมูลจำเพาะทางเทคนิค` : `${name} Technical Specifications`}</caption>
                    <tbody>
                      {techSpecs.map(([key, value]) => (
                        <tr key={key} className="border-b border-slate-50 last:border-0">
                          <th scope="row" className="py-2.5 font-medium text-slate-500 whitespace-nowrap text-left">
                            {specLabels[key]?.[locale] || specLabels[key]?.en || specLabels[zhKeyToEnKey[key]]?.[locale] || specLabels[zhKeyToEnKey[key]]?.en || key.replace(/([A-Z])/g, ' $1').replace(/^./, (s: string) => s.toUpperCase()).trim()}
                          </th>
                          <td className="py-2.5 text-slate-900 text-end font-medium">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {product.priceRemark && (
                    <p className="text-xs text-slate-400 mt-2">{product.priceRemark}</p>
                  )}
                </div>
              )}

              {/* 双材质 SKU 的挂牌价说明（priceRemark 里带两个 $，如 steel $35 / aluminum $65）。
                  声屏障这类单价产品不显示——价格块里已有计价单位，重复一遍是噪音。 */}
              {useKeyMetrics && product.priceRemark && (product.priceRemark.match(/\$/g) || []).length >= 2 && (
                <p className="text-xs text-slate-500">{product.priceRemark}</p>
              )}

              {/* 采购信息：MOQ / 交期 / 装柜量 / 包装
                  这四项是采购询价前必问的。原来只有 MOQ 一行 + 四条小字注释，
                  装柜量根本没有位置放，采购要滚到规格表第 15 行才看到起订量。
                  交期只固化「起算点」，天数按产品填 specs.leadTime —— 石笼 5-12 天
                  与全封闭 30-45 天都是真实值，统一天数要么自废卖点、要么过度承诺。 */}
              <div className="pt-5 border-t border-slate-100">
                <h2 className="text-base font-semibold text-slate-900 mb-3">
                  {locale === 'zh' ? '采购信息' : locale === 'vi' ? 'Thông tin đặt hàng' : locale === 'th' ? 'ข้อมูลการสั่งซื้อ' : 'Ordering'}
                </h2>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-3">
                    <dt className="text-slate-500 shrink-0">{locale === 'zh' ? '起订量' : locale === 'vi' ? 'SL tối thiểu' : locale === 'th' ? 'จำนวนขั้นต่ำ' : 'MOQ'}</dt>
                    <dd className="text-slate-900 font-medium text-right">
                      {product.moq
                        ? `${product.moq} ${priceUnit(product.priceRemark) || (locale === 'zh' ? '件' : 'units')}`
                        : (locale === 'zh' ? '可协商' : 'Negotiable')}
                    </dd>
                  </div>
                  {specRecord.leadTime && (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-slate-500 shrink-0">{locale === 'zh' ? '交期' : locale === 'vi' ? 'Thời gian giao' : locale === 'th' ? 'ระยะเวลาส่ง' : 'Lead time'}</dt>
                      <dd className="text-slate-900 font-medium text-right">
                        {specRecord.leadTime}
                        <span className="block text-xs font-normal text-slate-500 mt-0.5">
                          {locale === 'zh' ? '自定金到账起算，定制规格单独报价' : 'From receipt of deposit; custom specs quoted separately'}
                        </span>
                      </dd>
                    </div>
                  )}
                  {specRecord.loadingQty && (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-slate-500 shrink-0">{locale === 'zh' ? '装柜量' : locale === 'vi' ? 'Xếp container' : locale === 'th' ? 'บรรจุตู้' : 'Loading'}</dt>
                      <dd className="text-slate-900 font-medium text-right">{specRecord.loadingQty}</dd>
                    </div>
                  )}
                  {specRecord.packaging && (
                    <div className="flex items-start justify-between gap-3">
                      <dt className="text-slate-500 shrink-0">{locale === 'zh' ? '包装' : locale === 'vi' ? 'Đóng gói' : locale === 'th' ? 'บรรจุภัณฑ์' : 'Packaging'}</dt>
                      <dd className="text-slate-900 font-medium text-right">{specRecord.packaging}</dd>
                    </div>
                  )}
                </dl>
                {/* 装柜量是按产品尺寸与标准出口包装推算的，不是逐款实测过的装箱单。
                    必须把口径写出来，否则买家会当实测值拿去算运费。 */}
                <p className="text-xs text-slate-400 mt-3">
                  {locale === 'zh'
                    ? '装柜量为标准出口包装下的参考值，最终以报价时的装箱方案为准。'
                    : 'Loading figures are typical for standard export packing; the final loading plan is confirmed with the quotation.'}
                </p>
                {product.categorySlug === 'noise-barrier' && (
                  <p className="text-xs text-slate-500 mt-3">{locale === 'zh' ? MOQ_TRIAL_NOTE_ZH : MOQ_TRIAL_NOTE_EN}</p>
                )}
                {product.categorySlug === 'noise-barrier' && (
                  <p className="text-xs text-slate-500 mt-1">{locale === 'zh' ? TEST_REPORT_NOTE_ZH : TEST_REPORT_NOTE_EN}</p>
                )}
              </div>

              {/* Price */}
              {product.priceUsd && (
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="text-sm text-blue-600 mb-1">{locale === 'zh' ? 'FOB 天津港参考价' : locale === 'vi' ? 'Giá tham khảo FOB Thiên Tân' : locale === 'th' ? 'ราคาอ้างอิง FOB เทียนจิน' : 'Indicative FOB Tianjin Price'}</div>
                  <div className="text-3xl font-bold text-blue-700">
                    <span className="text-base font-normal text-blue-500 mr-1">{locale === 'zh' ? '起' : locale === 'vi' ? 'Từ' : locale === 'th' ? 'เริ่ม' : 'From'}</span>
                    ${product.priceUsd}
                    <span className="text-base font-normal text-blue-500">/{priceUnit(product.priceRemark) || (locale === 'zh' ? '件' : 'unit')}</span>
                  </div>
                  <p className="text-xs text-blue-700/70 mt-2">{locale === 'zh' ? QUOTE_NOTE_ZH : QUOTE_NOTE_EN}</p>
                </div>
              )}

              {/* CTA Buttons */}
              <InquiryButtonLarge
                productName={name}
                productSlug={product.slug}
                categorySlug={product.categorySlug}
                locale={locale}
              />

              <a
                href="https://wa.me/8618803189797"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-green-700 hover:bg-green-800 text-white rounded-xl font-semibold transition-all"
              >
                <span aria-hidden="true">💬</span> {locale === 'zh' ? 'WhatsApp咨询' : locale === 'vi' ? 'Trò chuyện trên WhatsApp' : locale === 'th' ? 'แชทบน WhatsApp' : 'Chat on WhatsApp'}
              </a>

              {/* Trust Badges */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md font-medium"><span aria-hidden="true">✓</span> ISO 9001</span>
                  {/* 原来这里对所有产品都打「✓ CE」，但 CE 只覆盖落石防护网，
                      护栏网 / 石笼 / 电焊网等产品页挂着 CE 属于不实宣称 */}
                  <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md font-medium"><span aria-hidden="true">✓</span> SGS / BV</span>
                  <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md font-medium"><span aria-hidden="true">🌍</span> {locale === 'zh' ? '出口30+国' : locale === 'vi' ? '30+ Quốc gia' : locale === 'th' ? '30+ ประเทศ' : '30+ Countries'}</span>
                  <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md font-medium"><span aria-hidden="true">🏭</span> {locale === 'zh' ? '工厂直供' : locale === 'vi' ? 'Trực tiếp nhà máy' : locale === 'th' ? 'โรงงานโดยตรง' : 'Factory Direct'}</span>
                </div>
              </div>

              {/* Quick Contact */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span aria-hidden="true">📞</span>
                  <a href="tel:+8618803189797" className="hover:text-blue-600 transition-colors">
                    +86 188 0318 9797
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <span aria-hidden="true">✉️</span>
                  <a href="mailto:annie@angumesh.com" className="hover:text-blue-600 transition-colors">
                    annie@angumesh.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 石笼三款专属：把「按件报价」换算成「每 m³ / 每 m² 成本」。
            GSC 里石笼相关的查询全部落在每立方、每平米上，而页面只有按件价，
            访客拿不到换算就只能自己估。组件内部按 slug 白名单渲染，
            其他品类不会出现空壳区块。 */}
        <GabionCostBlock slug={product.slug} priceUsd={product.priceUsd} locale={locale} />

        {/* Product FAQ */}
        {productFaqs.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{locale === 'zh' ? '常见问题' : locale === 'vi' ? 'Câu hỏi thường gặp' : locale === 'th' ? 'คำถามที่พบบ่อย' : 'Frequently Asked Questions'}</h2>
            <div className="space-y-3">
              {productFaqs.map((item, idx) => (
                <details key={idx} className="group bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer hover:bg-slate-50 transition-colors list-none">
                    <span className="font-medium text-slate-800 pr-4 text-sm md:text-base">{item.q}</span>
                    <svg
                      className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-4 text-slate-600 text-sm leading-relaxed">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        {/* 页内询价表单：Google 落地到产品页的访客多数不会点弹窗按钮，
            常驻表单能兜住这批人 */}
        <ProductQuoteForm
          productName={name}
          productSlug={product.slug}
          categorySlug={product.categorySlug}
          locale={locale}
          moqLabel={
            product.moq
              ? `${product.moq} ${priceUnit(product.priceRemark) || (locale === 'zh' ? '件' : 'units')}`
              : undefined
          }
        />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">{locale === 'zh' ? '相关产品' : locale === 'vi' ? 'Sản phẩm liên quan' : locale === 'th' ? 'สินค้าที่เกี่ยวข้อง' : 'Related Products'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
        )}

        {/* 延伸阅读：产品 → 文章的反向内链，只在有对应文章时出现 */}
        {relatedReading.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {RELATED_READING_LABEL[locale] || RELATED_READING_LABEL.en}
            </h2>
            <ul className="divide-y divide-slate-200 bg-white rounded-xl border border-slate-200 overflow-hidden">
              {relatedReading.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={post.href}
                    className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50 transition-colors group"
                  >
                    <span className="text-sm md:text-base font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </span>
                    <svg
                      className="w-4 h-4 flex-shrink-0 text-slate-400 group-hover:text-blue-600 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
