export interface ProductSpecifications {
  dimensions?: string;
  wireDiameter?: string;
  meshAperture?: string;
  surfaceTreatment?: string;
  material?: string;
  weight?: string;
  tensileStrength?: string;
  coating?: string;
  width?: string;
  length?: string;
  height?: string;
  rollLength?: string;
  colors?: string;
  post?: string;
  frame?: string;
  infill?: string;
  panelSize?: string;
  panelHeight?: string;
  panelWidth?: string;
  wallHeight?: string;
  totalHeight?: string;
  insertionLoss?: string;
  unitSize?: string;
  geotextile?: string;
  geogrid?: string;
  blastResistance?: string;
  ballistic?: string;
  impactResistance?: string;
  antiRam?: string;
  noiseReduction?: string;
  windLoad?: string;
  fireRating?: string;
  standard?: string;
  anchor?: string;
  rope?: string;
  brakingElement?: string;
  knotType?: string;
  barbSpacing?: string;
  barbLength?: string;
  loopsPerCoil?: string;
  coilDiameter?: string;
  bladeType?: string;
  bladeThickness?: string;
  wireGauge?: string;
  weaveType?: string;
  structure?: string;
  face?: string;
  facePlate?: string;
  soundAbsorbing?: string;
  connection?: string;
  foundation?: string;
  lifespan?: string;
  breakingStrength?: string;
  model?: string;
  net?: string;
  railType?: string;
  railSize?: string;
  outerMesh?: string;
  innerMesh?: string;
  coreWire?: string;
  selvage?: string;
  rollWeight?: string;
  base?: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  categorySlug: string;
  names: Record<string, string>;
  shortDescriptions: Record<string, string>;
  fullDescriptions: Record<string, string>;
  specifications: ProductSpecifications;
  specifications_zh?: ProductSpecifications;
  specifications_vi?: ProductSpecifications;
  specifications_th?: ProductSpecifications;
  applications: string[];
  applications_zh?: string[];
  applications_vi?: string[];
  applications_th?: string[];
  images: string[];
  /** 与 images 同序的逐图 alt（键为语种）。缺省时前端回退「产品名 - 序号」，
   *  图片搜索拿不到差异化信号，所以重点产品应尽量在库里填上。 */
  imageAlts?: Record<string, string[]>;
  /** 生产交期，形如 "7-15" 或 "20"（天）。JSON-LD Offer.deliveryLeadTime 用它，
   *  缺省回退 20 天。口径来自产品正文的 Lead Time 行 / FAQ 交期答案。 */
  leadTimeDays?: string;
  moq: number;
  priceUsd?: number;
  priceRemark?: string;
  isFeatured: boolean;
  seoTitle?: Record<string, string>;
  seoKeywords?: Record<string, string>;
  seoDescription?: Record<string, string>;
  faq?: Record<string, Array<{q: string; a: string}>>;
  createdAt: string;
  /** 内容最后修改时间。sitemap 的 lastmod 用它，缺了就只能退回 createdAt，
   *  改过文案的页面会一直显示建站日期，搜索引擎因此不会优先重抓。 */
  updatedAt?: string;
  sortWeight?: number;
  category_name_en?: string;
  category_name_zh?: string;
  [key: string]: any;
}

export interface Category {
  id: string;
  slug: string;
  parentSlug?: string;
  names: Record<string, string>;
  descriptions: Record<string, string>;
  image?: string;
  productCount?: number;
  children?: Category[];
}
