import Link from 'next/link';
import {localeHref} from '@/lib/routing';
import {
  GABION_UNITS,
  INSTALLED_RANGES,
  SPEC_LEVERS,
  fmt,
  isGabionCostProduct,
  unitVolume,
  type InstalledKey,
  type SpecLeverKey,
} from '@/lib/gabion-cost';

/**
 * 石笼产品页的「每立方米成品墙成本」区块。
 *
 * 背景：产品页原来只有一个「From $45/unit」，而 GSC 里石笼相关的查询
 * 全部落在「每立方多少钱」「每平米多少钱」上。访客带着 m³ 的预算进来，
 * 看到一个按件计价的价格，只能自己估——估错就走了。
 *
 * 这里做的不是再贴一个价格，而是把「按件」和「按 m³」的换算摊开：
 * 单价 ÷ 单件容积 = 每 m³ 网箱成本，再对照各区域竣工价区间，
 * 让访客自己就能判断「这个报价在成品墙里占多少比例」。
 *
 * 数字全部由挂牌价与几何参数算出来，不写死第二个价格源，
 * 后台改价后这里自动跟着变（这也是没有把价格写进文案的原因）。
 */

interface Copy {
  h2: string;
  lead: (unit: string) => string;
  stats: {list: string; meshPerM3: string; costPerM3: string; meshRate: string};
  perUnit: (dims: string, noun: string) => string;
  footnote: string;
  installedH3: string;
  installedNote: (share: string) => string;
  regionCol: string;
  regions: Record<InstalledKey, string>;
  leverH3: string;
  levers: Record<SpecLeverKey, string>;
  cta: string;
  ctaNote: string;
  defenceNote?: string;
  nouns: {box: string; mattress: string; bastion: string};
}

const COPY: Record<string, Copy> = {
  en: {
    h2: 'Cost per m³ of finished wall',
    lead: (unit) => `Gabion is quoted by the unit and bought by the cubic metre. Here is what one ${unit} works out to once it is built into a wall.`,
    stats: {
      list: 'Listed price',
      meshPerM3: 'Mesh per m³ of wall',
      costPerM3: 'Boxes per m³ of wall',
      meshRate: 'Effective mesh rate',
    },
    perUnit: (dims, noun) => `per ${dims} m ${noun}`,
    footnote: 'Boxes only. Stone fill, geotextile, lacing wire, labour, freight and duty are not included.',
    installedH3: 'What a built wall costs',
    installedNote: (share) => `Installed cost per cubic metre of finished wall, including stone fill, geotextile, labour and contractor margin. At the listed unit price, these boxes account for ${share} of that total — the rest is local.`,
    regionCol: 'Region',
    regions: {
      sea: 'Southeast Asia',
      me: 'Middle East',
      latam: 'Latin America',
      seu: 'Southern Europe',
      neu: 'N. Europe / N. America / Australia',
    },
    leverH3: 'What moves the unit price',
    levers: {
      zinc275: 'Zinc 275 g/m² (from 240)',
      wire30: 'Wire 3.0 mm (from 2.7)',
      galfan: 'Galfan Zn-5% Al',
      wire34: 'Wire 3.4 mm',
      pvc: 'PVC coated',
    },
    cta: 'Full 2026 cost breakdown — per m³, per m² and per running metre',
    ctaNote: 'Includes the five ways a gabion quote gets inflated, and the six lines every RFQ should contain.',
    defenceNote: 'Hesco units are specified by blast rating and liner, not by wall volume — the per-m³ figure above is for budget comparison only.',
    nouns: {box: 'box', mattress: 'mattress', bastion: 'unit'},
  },
  zh: {
    h2: '每立方米成品墙成本',
    lead: (unit) => `石笼网按件报价，按立方采购。${unit}装进墙里折合多少，这里一次算清。`,
    stats: {
      list: '挂牌价',
      meshPerM3: '每 m³ 墙体用网面',
      costPerM3: '每 m³ 网箱成本',
      meshRate: '折合网面单价',
    },
    perUnit: (dims, noun) => `/${dims} m ${noun}`,
    footnote: '只含网箱。石料、土工布、扎丝、人工、运费与关税均不含。',
    installedH3: '砌成墙要多少钱',
    installedNote: (share) => `成品墙竣工价（每 m³，含石料、土工布、人工与管理费）。按当前挂牌价，本款网箱约占其中的 ${share}，其余都是本地成本。`,
    regionCol: '地区',
    regions: {
      sea: '东南亚',
      me: '中东',
      latam: '拉美',
      seu: '南欧',
      neu: '北欧 / 北美 / 澳洲',
    },
    leverH3: '哪些规格会把单价推上去',
    levers: {
      zinc275: '锌层 275 g/m²（原 240）',
      wire30: '丝径 3.0 mm（原 2.7）',
      galfan: 'Galfan 锌铝',
      wire34: '丝径 3.4 mm',
      pvc: 'PVC 涂塑',
    },
    cta: '2026 完整成本拆解 —— 每立方、每平米、每延米',
    ctaNote: '含五种报价注水手法，以及询价单上必须写清的六项。',
    defenceNote: 'Hesco 按防爆等级与内衬规格定价，不按墙体体积计价 —— 上面的每 m³ 数字仅用于预算对比。',
    nouns: {box: '网箱', mattress: '护垫', bastion: '单元'},
  },
  vi: {
    h2: 'Chi phí mỗi m³ tường hoàn thiện',
    lead: (unit) => `Rọ đá được báo giá theo chiếc nhưng mua theo mét khối. Đây là quy đổi của một ${unit} khi đã vào tường.`,
    stats: {
      list: 'Giá niêm yết',
      meshPerM3: 'Lưới mỗi m³ tường',
      costPerM3: 'Chi phí rọ mỗi m³',
      meshRate: 'Đơn giá lưới',
    },
    perUnit: (dims, noun) => `/ ${noun} ${dims} m`,
    footnote: 'Chỉ tính rọ. Đá, vải địa kỹ thuật, dây buộc, nhân công, cước và thuế chưa gồm.',
    installedH3: 'Chi phí một bức tường hoàn thiện',
    installedNote: (share) => `Chi phí hoàn thiện mỗi m³ (gồm đá, vải địa kỹ thuật, nhân công và phí quản lý). Với giá niêm yết hiện tại, rọ của sản phẩm này chiếm khoảng ${share}; phần còn lại là chi phí tại địa phương.`,
    regionCol: 'Khu vực',
    regions: {
      sea: 'Đông Nam Á',
      me: 'Trung Đông',
      latam: 'Mỹ Latinh',
      seu: 'Nam Âu',
      neu: 'Bắc Âu / Bắc Mỹ / Úc',
    },
    leverH3: 'Yếu tố nào đẩy giá lên',
    levers: {
      zinc275: 'Kẽm 275 g/m² (từ 240)',
      wire30: 'Dây 3.0 mm (từ 2.7)',
      galfan: 'Galfan Zn-5% Al',
      wire34: 'Dây 3.4 mm',
      pvc: 'Phủ PVC',
    },
    cta: 'Phân tích chi phí 2026 đầy đủ — mỗi m³, mỗi m² và mỗi mét dài',
    ctaNote: 'Gồm năm cách báo giá bị thổi phồng, và sáu mục bắt buộc trong RFQ.',
    defenceNote: 'Rọ Hesco được định giá theo cấp chống nổ và lớp lót, không theo thể tích tường — con số mỗi m³ ở trên chỉ dùng để tham chiếu ngân sách.',
    nouns: {box: 'rọ', mattress: 'đệm', bastion: 'khối'},
  },
  th: {
    h2: 'ต้นทุนต่อ m³ ของกำแพงที่สร้างเสร็จ',
    lead: (unit) => `กล่องเกเบียนเสนอราคาเป็นใบ แต่วัดกันเป็นลูกบาศก์เมตร นี่คือตัวเลขของ ${unit} หนึ่งใบเมื่ออยู่ในกำแพงแล้ว`,
    stats: {
      list: 'ราคาป้าย',
      meshPerM3: 'ตาข่ายต่อ m³ กำแพง',
      costPerM3: 'ค่ากล่องต่อ m³',
      meshRate: 'ราคาตาข่ายต่อ m²',
    },
    perUnit: (dims, noun) => `/ ${noun} ${dims} m`,
    footnote: 'เฉพาะกล่อง หิน ผ้าใบธรณี ลวดผูก ค่าแรง ค่าขนส่ง และภาษีไม่รวม',
    installedH3: 'กำแพงที่สร้างเสร็จราคาเท่าไร',
    installedNote: (share) => `ต้นทุนต่อ m³ เมื่อสร้างเสร็จ (รวมหิน ผ้าใบธรณี ค่าแรง และค่าบริหาร) ที่ราคาป้ายปัจจุบัน กล่องรุ่นนี้คิดเป็นประมาณ ${share} ส่วนที่เหลือเป็นต้นทุนในพื้นที่`,
    regionCol: 'ภูมิภาค',
    regions: {
      sea: 'เอเชียตะวันออกเฉียงใต้',
      me: 'ตะวันออกกลาง',
      latam: 'ละตินอเมริกา',
      seu: 'ยุโรปใต้',
      neu: 'ยุโรปเหนือ / อเมริกาเหนือ / ออสเตรเลีย',
    },
    leverH3: 'สเปคใดทำให้ราคาสูงขึ้น',
    levers: {
      zinc275: 'สังกะสี 275 g/m² (จาก 240)',
      wire30: 'ลวด 3.0 mm (จาก 2.7)',
      galfan: 'Galfan Zn-5% Al',
      wire34: 'ลวด 3.4 mm',
      pvc: 'เคลือบ PVC',
    },
    cta: 'เจาะลึกต้นทุนปี 2026 — ต่อ m³ ต่อ m² และต่อเมตรยาว',
    ctaNote: 'พร้อมห้าวิธีที่ใบเสนอราคาถูกบวกเกิน และหกข้อที่ RFQ ต้องระบุ',
    defenceNote: 'รุ่น Hesco คิดราคาตามระดับกันระเบิดและชั้นบุ ไม่ได้คิดตามปริมาตรกำแพง ตัวเลขต่อ m³ ข้างบนใช้เทียบงบประมาณเท่านั้น',
    nouns: {box: 'กล่อง', mattress: 'เบาะ', bastion: 'ยูนิต'},
  },
};

/** 成本指南文章（四语种都指向对应语种版本，未译语种由文章页自身 canonical 处理） */
const GUIDE_SLUG = 'gabion-retaining-wall-cost-2026';

export default function GabionCostBlock({
  slug,
  priceUsd,
  locale,
}: {
  slug: string;
  priceUsd?: number;
  locale: string;
}) {
  if (!priceUsd || priceUsd <= 0) return null;
  if (!isGabionCostProduct(slug)) return null;

  const unit = GABION_UNITS[slug];
  const copy = COPY[locale] || COPY.en;
  const volume = unitVolume(unit);
  const costPerM3 = priceUsd / volume;
  const meshPerM3 = unit.mesh / volume;
  const meshRate = priceUsd / unit.mesh;
  const dims = `${unit.length}×${unit.width}×${unit.height}`;
  const noun = slug.includes('mattress')
    ? copy.nouns.mattress
    : slug.includes('hesco')
    ? copy.nouns.bastion
    : copy.nouns.box;
  const unitLabel = `${dims} m ${noun}`;

  // 网箱占竣工价的比例：用最低造价市场算上限、最高造价市场算下限
  const shareHigh = Math.round((costPerM3 / INSTALLED_RANGES[0].low) * 100);
  const shareLow = Math.round((costPerM3 / INSTALLED_RANGES[4].high) * 100);
  const share = `${Math.min(shareLow, shareHigh)}–${Math.max(shareLow, shareHigh)}%`;

  const isDefence = slug.includes('hesco');

  return (
    <section aria-labelledby="gabion-cost-heading" className="mt-12">
      <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">
        <h2 id="gabion-cost-heading" className="text-2xl font-bold text-slate-900 mb-3">
          {copy.h2}
        </h2>
        <p className="text-slate-600 leading-relaxed mb-6">{copy.lead(unitLabel)}</p>

        {/* 四个换算结果 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs font-medium text-slate-500">{copy.stats.list}</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">${fmt(priceUsd)}</div>
            <div className="text-xs text-slate-500 mt-1">{copy.perUnit(dims, noun)}</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs font-medium text-slate-500">{copy.stats.meshPerM3}</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">{fmt(meshPerM3, 1)} m²</div>
            <div className="text-xs text-slate-500 mt-1">
              {fmt(unit.mesh, 0)} m² ÷ {fmt(volume, 1)} m³
            </div>
          </div>
          <div className="rounded-xl bg-blue-50 p-4">
            <div className="text-xs font-medium text-blue-600">{copy.stats.costPerM3}</div>
            <div className="mt-1 text-2xl font-bold text-blue-700 tabular-nums">${fmt(costPerM3, 1)}</div>
            <div className="text-xs text-blue-600/80 mt-1">${fmt(priceUsd)} ÷ {fmt(volume, 1)} m³</div>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="text-xs font-medium text-slate-500">{copy.stats.meshRate}</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">${fmt(meshRate, 2)}</div>
            <div className="text-xs text-slate-500 mt-1">/ m²</div>
          </div>
        </div>
        <p className="text-xs text-slate-400 mt-3">{copy.footnote}</p>

        {/* 各区域竣工价 */}
        <h3 className="text-base font-semibold text-slate-900 mt-8 mb-2">{copy.installedH3}</h3>
        <table className="w-full text-sm">
          <caption className="sr-only">{copy.installedH3}</caption>
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-200">
              <th scope="col" className="py-2 font-medium">{copy.regionCol}</th>
              <th scope="col" className="py-2 font-medium text-right">USD / m³</th>
            </tr>
          </thead>
          <tbody>
            {INSTALLED_RANGES.map((r) => (
              <tr key={r.key} className="border-b border-slate-50 last:border-0">
                <th scope="row" className="py-2.5 font-normal text-slate-600 text-left">{copy.regions[r.key]}</th>
                <td className="py-2.5 text-right tabular-nums text-slate-900 font-medium">
                  {r.low}–{r.high}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-slate-500 leading-relaxed mt-3">
          {isDefence && copy.defenceNote ? copy.defenceNote : copy.installedNote(share)}
        </p>

        {/* 规格加价 */}
        <h3 className="text-base font-semibold text-slate-900 mt-8 mb-3">{copy.leverH3}</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
          {SPEC_LEVERS.map((l) => (
            <li key={l.key} className="flex items-baseline justify-between gap-3 border-b border-slate-50 py-1.5 text-sm">
              <span className="text-slate-600">{copy.levers[l.key]}</span>
              <span className="tabular-nums text-slate-900 font-medium whitespace-nowrap">
                ${fmt(priceUsd * l.factor, 0)}
                <span className="text-slate-400 font-normal ml-1">
                  ({l.factor >= 1 ? '+' : ''}
                  {Math.round((l.factor - 1) * 100)}%)
                </span>
              </span>
            </li>
          ))}
        </ul>

        <Link
          href={localeHref(locale, `/blog/${GUIDE_SLUG}`)}
          className="mt-8 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 transition-colors p-4 group"
        >
          <span className="text-blue-600 mt-0.5" aria-hidden="true">→</span>
          <span>
            <span className="block font-semibold text-slate-900 group-hover:text-blue-700">{copy.cta}</span>
            <span className="block text-xs text-slate-500 mt-1">{copy.ctaNote}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
