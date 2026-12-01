import type {Product} from '@/types/product';

/**
 * 产品页「相关产品」的场景化排序
 *
 * 背景：原逻辑是「同品类按 sort_weight 取前 4」。声屏障 9 款无论打开哪一款，
 * 下面挂的都是同一批产品——公路项目页推全封闭、厂房页推轨道板，
 * 采购看了也不会点，等于浪费了全站权重最高的 4 个内链位。
 *
 * 现在按「真实工程里会一起出现」配对：
 *   - 公路 → 直立 / 弯弧 / 透明景观段 / 桥梁段
 *   - 轨道 → 全封闭 / 直立 / 透明
 *   - 厂房 → 设备隔声 / 整体封闭
 *   - 围栏 → 同一道围栏的配套件（网片 + 刺绳 + 立柱）
 *   - 石笼 ↔ 边坡：挡墙与落石防护在同一个项目里出现
 *
 * 三条规则：
 * 1. 表里列出的按顺序优先，自动跳过自己和已下线的 slug（不用维护删除）
 * 2. 不足 4 个时用同品类其他产品补齐，不留空位
 * 3. 表里没有的产品退回原逻辑（同品类按 sort_weight 前 4）
 *
 * 允许写跨品类 slug：只有这里显式写出来的才跨，不做自动跨品类推荐，
 * 否则「相关产品」会退化成随机推荐。
 */

export const MAX_RELATED_PRODUCTS = 4;

export const RELATED_PRODUCT_OVERRIDES: Record<string, string[]> = {
  // ────────── 声屏障 ──────────
  // 公路是最主的场景，下游分叉到桥梁段、景观透明段
  'highway-noise-barrier-3m': [
    'metal-upright-noise-barrier',
    'metal-bent-curved-noise-barrier',
    'transparent-acrylic-glass-noise-barrier',
    'bridge-noise-barrier',
  ],
  // 直立板是通用结构，公路、厂房、轨道三个场景都用，按「远处公路 → 弯道 → 轨道 → 厂区」分叉。
  // 轨道屏原来只被全封闭一款链到（入链 1 个），这里补上——直立板本身就是轨道的标准配置。
  'metal-upright-noise-barrier': [
    'highway-noise-barrier-3m',
    'metal-bent-curved-noise-barrier',
    'rail-transit-noise-barrier',
    'factory-noise-barrier-4m',
  ],
  // 弯弧多用于公路弯道与匝道，与直立同结构、与透明板同景观要求
  'metal-bent-curved-noise-barrier': [
    'highway-noise-barrier-3m',
    'metal-upright-noise-barrier',
    'transparent-acrylic-glass-noise-barrier',
    'bridge-noise-barrier',
  ],
  // 透明板几乎只出现在景观段、桥梁与轨道站台（后两者都对采光有硬要求），优先推这三类
  'transparent-acrylic-glass-noise-barrier': [
    'highway-noise-barrier-3m',
    'metal-bent-curved-noise-barrier',
    'bridge-noise-barrier',
    'rail-transit-noise-barrier',
  ],
  // 桥梁段受风载与自重限制，客户通常同时比较透明板与弯弧
  'bridge-noise-barrier': [
    'highway-noise-barrier-3m',
    'transparent-acrylic-glass-noise-barrier',
    'metal-bent-curved-noise-barrier',
    'metal-upright-noise-barrier',
  ],
  // 轨道项目一旦要求全封闭，预算量级直接跳到 fully-enclosed
  'rail-transit-noise-barrier': [
    'fully-enclosed-noise-barrier',
    'highway-noise-barrier-3m',
    'metal-upright-noise-barrier',
    'transparent-acrylic-glass-noise-barrier',
  ],
  // 厂房：先看设备隔声（近距离），再看整体封闭（车间级）
  'factory-noise-barrier-4m': [
    'equipment-noise-barrier-2.5m',
    'fully-enclosed-noise-barrier',
    'metal-upright-noise-barrier',
    'metal-bent-curved-noise-barrier',
  ],
  'equipment-noise-barrier-2.5m': [
    'factory-noise-barrier-4m',
    'fully-enclosed-noise-barrier',
    'metal-upright-noise-barrier',
    'metal-bent-curved-noise-barrier',
  ],
  // 全封闭是最高单价，向下带公路、轨道、厂房三条线
  'fully-enclosed-noise-barrier': [
    'highway-noise-barrier-3m',
    'rail-transit-noise-barrier',
    'factory-noise-barrier-4m',
    'equipment-noise-barrier-2.5m',
  ],

  // ────────── 护栏网 ──────────
  // 周界安防四件套互相带，最后一位跨到链环围栏
  'anti-climb-fence-358': [
    'double-wire-fence-868',
    'security-fence-barbed-top',
    'heavy-duty-blast-barrier-2.5m',
    'chain-link-fence-50mm',
  ],
  'double-wire-fence-868': [
    'anti-climb-fence-358',
    'security-fence-barbed-top',
    'heavy-duty-blast-barrier-2.5m',
    'chain-link-fence-50mm',
  ],
  // 刺绳顶围栏 → 刺绳卷/刺绳丝是最典型的配套采购
  'security-fence-barbed-top': [
    'anti-climb-fence-358',
    'razor-barbed-wire-bto22',
    'steel-barbed-wire-12x14',
    'double-wire-fence-868',
  ],
  'heavy-duty-blast-barrier-2.5m': [
    'security-fence-barbed-top',
    'anti-climb-fence-358',
    'double-wire-fence-868',
    'stadium-fence-50mm',
  ],
  // 活动场景：体育场 ↔ 演出护栏 ↔ 临时围栏，租赁商一次配齐
  'stadium-fence-50mm': [
    'concert-crowd-barrier',
    'temporary-fence-au-2100x2400',
    'temporary-fence-us-6x10',
    'anti-climb-fence-358',
  ],
  'concert-crowd-barrier': [
    'temporary-fence-au-2100x2400',
    'temporary-fence-us-6x10',
    'stadium-fence-50mm',
    'security-fence-barbed-top',
  ],
  'temporary-fence-au-2100x2400': [
    'temporary-fence-us-6x10',
    'concert-crowd-barrier',
    'stadium-fence-50mm',
    'anti-climb-fence-358',
  ],
  'temporary-fence-us-6x10': [
    'temporary-fence-au-2100x2400',
    'concert-crowd-barrier',
    'stadium-fence-50mm',
    'anti-climb-fence-358',
  ],

  // ────────── 丝网 ──────────
  // 链环围栏是丝网里唯一「成套围栏」，与双丝/刺绳同场景
  'chain-link-fence-50mm': [
    'welded-wire-mesh-50mm',
    'holland-wire-mesh-50mm',
    'crimped-wire-mesh-10mm',
    'anti-climb-fence-358',
  ],
  'welded-wire-mesh-50mm': [
    'chain-link-fence-50mm',
    'crimped-wire-mesh-10mm',
    'holland-wire-mesh-50mm',
    'hexagonal-wire-mesh-25mm',
  ],
  'crimped-wire-mesh-10mm': [
    'welded-wire-mesh-50mm',
    'chain-link-fence-50mm',
    'holland-wire-mesh-50mm',
    'hexagonal-wire-mesh-25mm',
  ],
  'holland-wire-mesh-50mm': [
    'chain-link-fence-50mm',
    'welded-wire-mesh-50mm',
    'hexagonal-wire-mesh-25mm',
    'cattle-fence-150mm',
  ],
  'hexagonal-wire-mesh-25mm': [
    'holland-wire-mesh-50mm',
    'cattle-fence-150mm',
    'chain-link-fence-50mm',
    'welded-wire-mesh-50mm',
  ],
  'cattle-fence-150mm': [
    'hexagonal-wire-mesh-25mm',
    'holland-wire-mesh-50mm',
    'welded-wire-mesh-50mm',
    'steel-barbed-wire-12x14',
  ],
  // 刺绳类互相带，并跨到刺绳顶围栏（成品围栏 vs 原材料）
  'razor-barbed-wire-bto22': [
    'steel-barbed-wire-12x14',
    'security-fence-barbed-top',
    'chain-link-fence-50mm',
    'welded-wire-mesh-50mm',
  ],
  'steel-barbed-wire-12x14': [
    'razor-barbed-wire-bto22',
    'security-fence-barbed-top',
    'cattle-fence-150mm',
    'chain-link-fence-50mm',
  ],

  // ────────── 石笼网 ↔ 边坡防护 ──────────
  // 挡土墙（石笼）与落石防护（边坡网）在同一个山区项目里成对出现，
  // 所以这里全部跨品类配对，而不是只在本品类 3 款里循环。
  'galvanized-gabion-box-2x1x1m': [
    'reno-mattress-6x2x0.3m',
    'hesco-bastion-blast-wall-1x1x1m',
    'active-slope-protection-net-dns50',
    'passive-slope-protection-barrier-gl100',
  ],
  'reno-mattress-6x2x0.3m': [
    'galvanized-gabion-box-2x1x1m',
    'hesco-bastion-blast-wall-1x1x1m',
    'active-slope-protection-net-dns50',
    'passive-slope-protection-barrier-gl100',
  ],
  'hesco-bastion-blast-wall-1x1x1m': [
    'galvanized-gabion-box-2x1x1m',
    'reno-mattress-6x2x0.3m',
    'passive-slope-protection-barrier-gl100',
    'active-slope-protection-net-dns50',
  ],
  'active-slope-protection-net-dns50': [
    'passive-slope-protection-barrier-gl100',
    'galvanized-gabion-box-2x1x1m',
    'reno-mattress-6x2x0.3m',
    'hesco-bastion-blast-wall-1x1x1m',
  ],
  'passive-slope-protection-barrier-gl100': [
    'active-slope-protection-net-dns50',
    'galvanized-gabion-box-2x1x1m',
    'reno-mattress-6x2x0.3m',
    'hesco-bastion-blast-wall-1x1x1m',
  ],
};

/**
 * 选出产品页底部的相关产品。
 *
 * @param product     当前产品
 * @param allProducts 全站产品（getCatalog 的结果，顺序即 sort_weight）
 */
export function pickRelatedProducts(product: Product, allProducts: Product[]): Product[] {
  const bySlug = new Map(allProducts.map((p) => [p.slug, p]));
  const seen = new Set<string>([product.slug]);
  const picked: Product[] = [];

  // 1. 表里显式声明的优先（可跨品类）
  for (const slug of RELATED_PRODUCT_OVERRIDES[product.slug] ?? []) {
    if (picked.length >= MAX_RELATED_PRODUCTS) break;
    const candidate = bySlug.get(slug);
    // 已下线的产品不在 catalog 里，bySlug 取不到，自然跳过
    if (candidate && !seen.has(candidate.slug)) {
      picked.push(candidate);
      seen.add(candidate.slug);
    }
  }

  // 2. 不足 4 个用同品类补齐，保证卡片网格不出现空位
  for (const candidate of allProducts) {
    if (picked.length >= MAX_RELATED_PRODUCTS) break;
    if (candidate.categorySlug !== product.categorySlug || seen.has(candidate.slug)) continue;
    picked.push(candidate);
    seen.add(candidate.slug);
  }

  return picked;
}
