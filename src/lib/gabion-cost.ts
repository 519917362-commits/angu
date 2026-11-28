/**
 * 石笼网成本口径的统一数据源。
 *
 * 为什么单独抽一份：
 * GSC 2026-11-28 的数据显示，「gabion wall cost」这一簇 8 个变体约 90 次曝光，
 * 排名 7–59，只有 1 次点击——是全站唯一被验证有需求的词簇。
 * 这些查询落在三个不同的计价单位上（每立方、每平米、每延米），
 * 而站上原来只有「每箱 45 美元」一个数，两边对不上，页面也就答不准。
 *
 * 这里把「几何 → 每 m³ 网面用量 → 每 m³ 造价」的换算固定在代码里，
 * 产品页与文章附录共用，避免两处写两套数字再次互相打架。
 *
 * 已知口径（与产品页挂牌价一致）：
 * - 石笼箱 2×1×1m 挂牌 USD 45/件 → 11 m² 网面 → 4.09 美元/m² 网面
 * - 雷诺护垫 6×2×0.3m 挂牌 USD 55/件 → 30 m² 网面
 * - Hesco 防爆墙 1×1×1m 挂牌 USD 45/件 → 6 m² 网面
 * 成品墙竣工价区间取自 2026 年文章，两者相乘即为「网箱占造价多少」。
 */

export interface GabionUnit {
  /** 长 × 宽 × 高（米），用于算单件容积 */
  length: number;
  width: number;
  height: number;
  /** 单件网面面积（m²，含隔板） */
  mesh: number;
}

/** 在架 3 款石笼产品的几何参数，key 必须与产品 slug 完全一致 */
export const GABION_UNITS: Record<string, GabionUnit> = {
  'galvanized-gabion-box-2x1x1m': {length: 2, width: 1, height: 1, mesh: 11},
  'reno-mattress-6x2x0.3m': {length: 6, width: 2, height: 0.3, mesh: 30},
  'hesco-bastion-blast-wall-1x1x1m': {length: 1, width: 1, height: 1, mesh: 6},
};

export function unitVolume(u: GabionUnit): number {
  return u.length * u.width * u.height;
}

/** 该产品是否适用成本区块（只有登记了几何参数的才渲染，不猜） */
export function isGabionCostProduct(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(GABION_UNITS, slug);
}

/** 成品墙竣工价区间（USD/m³，含石料、土工布、人工、管理费） */
export const INSTALLED_RANGES = [
  {key: 'sea', low: 55, high: 95},
  {key: 'me', low: 65, high: 110},
  {key: 'latam', low: 70, high: 120},
  {key: 'seu', low: 90, high: 150},
  {key: 'neu', low: 100, high: 180},
] as const;

export type InstalledKey = (typeof INSTALLED_RANGES)[number]['key'];

/**
 * 规格变更对网箱单价的影响倍率。
 * 线径按钢量线性（2.7→3.0 是 +23%，2.7→3.4 是 +58%），
 * 锌层与 PVC 按市场溢价，取区间中值参与连乘。
 */
export const SPEC_LEVERS = [
  {key: 'zinc275', factor: 1.08},
  {key: 'wire30', factor: 1.23},
  {key: 'galfan', factor: 1.15},
  {key: 'wire34', factor: 1.58},
  {key: 'pvc', factor: 1.3},
] as const;

export type SpecLeverKey = (typeof SPEC_LEVERS)[number]['key'];

/**
 * 不同箱型「每立方米成品墙要用多少平方米网面」。
 * 这是把「每 m² 网面报价」换成「每 m³ 墙体造价」的唯一桥梁，
 * 也是同一份报价在不同箱型下差出 50% 的原因。
 */
export const MESH_PER_M3 = [
  {key: 'box2x1x1', mesh: 11, volume: 2},
  {key: 'box1p5x1x1', mesh: 8.5, volume: 1.5},
  {key: 'box1x1x1', mesh: 6, volume: 1},
  {key: 'box2x1x0p5', mesh: 7.5, volume: 1},
  {key: 'mattress6x2x0p3', mesh: 30, volume: 3.6},
] as const;

export type MeshRowKey = (typeof MESH_PER_M3)[number]['key'];

/**
 * 每延米造价：墙高、底宽 → 每米墙体的立方数。
 * 底宽按墙高的 0.55 倍取（1:6 墙面坡 + 趾部键槽的常见断面），
 * 页面必须写明「以工程师断面为准」，否则会被当成结构设计值使用。
 */
export const PER_METRE_ROWS = [
  {height: 1.5, base: 0.8},
  {height: 2, base: 1.1},
  {height: 3, base: 1.65},
  {height: 4, base: 2.2},
  {height: 5, base: 2.75},
  {height: 6, base: 3.3},
] as const;

/** 换算用参考网面价（USD/m²，标准 2.7mm / 240g 的中间值） */
export const REFERENCE_MESH_RATE = 7;
/** 换算用的两个竣工价锚点，覆盖低造价与高造价市场 */
export const REFERENCE_INSTALLED_LOW = 70;
export const REFERENCE_INSTALLED_HIGH = 120;

/** 数字格式化：整数不带小数，小数保留 1–2 位，避免千分位在不同语种下乱掉 */
export function fmt(n: number, digits = 0): string {
  const fixed = n.toFixed(digits);
  const [int, dec] = fixed.split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return dec ? `${grouped}.${dec}` : grouped;
}
