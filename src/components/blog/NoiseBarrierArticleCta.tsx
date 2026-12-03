import Link from 'next/link';
import type { Product } from '@/types/product';
import { localeHref } from '@/lib/routing';

/**
 * 声屏障文章 · 正文后的「推荐型号 + 报价」模块（SEO v2 方案 C-03 / C-05 / C-06 / 8.1）。
 *
 * GSC 2026-12-03：成本文章排名 5.6、插入损失文章 6.3、类型对比 12.2 ——
 * 三篇都已进入首页附近，但文章读完只有页尾的产品卡，没有起订量、交期、报价入口，
 * 也没有方案要求的那几条锚文本内链（noise barrier manufacturer / noise barrier products /
 * highway noise barrier / transparent bridge noise barrier）。
 *
 * 起订量：取 catalog 里声屏障 9 款的实际起订量最小–最大，后台改动自动跟随。
 * 刻意不放价格：成本文章正文写的是「屏体+立柱 FOB USD 52–82/m²」，产品页挂牌是「屏体 USD 20–30/m²」，
 * 两个口径同屏会自相矛盾；且方案 v2 待确认事项 #2（成本页是否出现明确价格区间）尚未拍板。
 * 交期：来自 DB lead_time_days（标准款 10–20 天，全封闭最长 45 天），不在 light catalog 里，写死需同步。
 */

type Spot = { slug: string; anchor: Record<string, string> };

/** 每篇文章主推一款型号（方案 8.1 指定的目标页与锚文本） */
const SPOTLIGHT: Record<string, Spot> = {
  'noise-barrier-insertion-loss-design': {
    slug: 'highway-noise-barrier-3m',
    anchor: { en: 'highway noise barrier', zh: '公路声屏障', vi: 'tường chắn âm cao tốc', th: 'แผงกั้นเสียงทางหลวง' },
  },
  'noise-barrier-types-comparison': {
    slug: 'bridge-noise-barrier',
    anchor: { en: 'transparent bridge noise barrier', zh: '桥梁透明声屏障', vi: 'tường chắn âm cầu trong suốt', th: 'แผงกั้นเสียงสะพานโปร่งใส' },
  },
  'noise-barrier-cost-per-square-meter': {
    slug: 'highway-noise-barrier-3m',
    anchor: { en: 'highway noise barrier', zh: '公路声屏障', vi: 'tường chắn âm cao tốc', th: 'แผงกั้นเสียงทางหลวง' },
  },
  'noise-barrier-installation-guide': {
    slug: 'metal-upright-noise-barrier',
    anchor: { en: 'metal upright noise barrier', zh: '金属直立式声屏障', vi: 'tường chắn âm kim loại thẳng đứng', th: 'แผงกั้นเสียงโลหะแบบตั้งตรง' },
  },
};

/** 泰语插入损失文章已排名第 4，方案 8.1 指定导向泰语桥梁产品页 */
const TH_OVERRIDE: Record<string, Spot> = {
  'noise-barrier-insertion-loss-design': {
    slug: 'bridge-noise-barrier',
    anchor: { th: 'แผงกั้นเสียงสะพาน' },
  },
};

const T: Record<string, {
  kicker: string; title: string; facts: (mLo: number, mHi: number) => string;
  spot: string; mfr: string; products: string; quote: string;
}> = {
  en: {
    kicker: 'From the factory',
    title: 'Pricing a real wall? Send the drawing, get a quote with the loading plan.',
    facts: (mLo, mHi) => `MOQ ${mLo}–${mHi} m² · standard models ship 10–20 days after deposit · FOB Tianjin, posts and fittings quoted with the panels.`,
    spot: 'Recommended model for this topic:',
    mfr: 'noise barrier manufacturer',
    products: 'noise barrier products',
    quote: 'Request a project quote',
  },
  zh: {
    kicker: '工厂直供',
    title: '要给真实项目报价？发图纸过来，报价附装柜方案。',
    facts: (mLo, mHi) => `起订量 ${mLo}–${mHi} m² · 标准型号定金到账后 10–20 天发货 · FOB 天津，立柱与配件随屏体一并报价。`,
    spot: '本文推荐型号：',
    mfr: '声屏障厂家',
    products: '声屏障产品对比',
    quote: '获取项目报价',
  },
  vi: {
    kicker: 'Trực tiếp từ nhà máy',
    title: 'Cần báo giá cho dự án thật? Gửi bản vẽ, nhận báo giá kèm phương án đóng container.',
    facts: (mLo, mHi) => `MOQ ${mLo}–${mHi} m² · mẫu tiêu chuẩn giao 10–20 ngày sau khi nhận cọc · FOB Thiên Tân, trụ và phụ kiện báo giá cùng tấm chắn.`,
    spot: 'Mẫu đề xuất cho chủ đề này:',
    mfr: 'nhà sản xuất tường chắn âm',
    products: 'các mẫu tường chắn âm',
    quote: 'Nhận báo giá dự án',
  },
  th: {
    kicker: 'ตรงจากโรงงาน',
    title: 'ต้องการราคาสำหรับโครงการจริง? ส่งแบบมา รับใบเสนอราคาพร้อมแผนบรรจุตู้',
    facts: (mLo, mHi) => `MOQ ${mLo}–${mHi} ตร.ม. · รุ่นมาตรฐานจัดส่งภายใน 10–20 วันหลังรับมัดจำ · FOB เทียนจิน เสนอราคาเสาและอุปกรณ์พร้อมแผง`,
    spot: 'รุ่นแนะนำสำหรับหัวข้อนี้:',
    mfr: 'ผู้ผลิตแผงกั้นเสียง',
    products: 'เปรียบเทียบแผงกั้นเสียงทุกรุ่น',
    quote: 'ขอใบเสนอราคาโครงการ',
  },
};

export function NoiseBarrierArticleCta({
  locale,
  postSlug,
  products,
}: {
  locale: string;
  postSlug: string;
  products: Product[];
}) {
  const t = T[locale] || T.en;
  const nb = products.filter((p) => p.categorySlug === 'noise-barrier');
  const moqs = nb.map((p) => p.moq).filter((n) => typeof n === 'number' && n > 0);

  const spotCfg = (locale === 'th' && TH_OVERRIDE[postSlug]) || SPOTLIGHT[postSlug];
  const spotProduct = spotCfg ? nb.find((p) => p.slug === spotCfg.slug) : undefined;
  const spotAnchor = spotCfg ? spotCfg.anchor[locale] || spotCfg.anchor.en : '';

  return (
    <aside className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-8">
      <p className="text-xs font-semibold tracking-widest uppercase text-blue-700">{t.kicker}</p>
      <p className="mt-2 text-lg sm:text-xl font-bold text-slate-900 leading-snug">{t.title}</p>
      {moqs.length > 0 && (
        <p className="mt-3 text-sm text-slate-700">
          {t.facts(Math.min(...moqs), Math.max(...moqs))}
        </p>
      )}
      {spotProduct && spotAnchor && (
        <p className="mt-3 text-sm text-slate-700">
          {t.spot}{' '}
          <Link href={localeHref(locale, `/products/${spotProduct.slug}`)} className="font-semibold text-blue-700 underline hover:text-blue-900">
            {spotAnchor}
          </Link>
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
        <Link href={`${localeHref(locale, '/noise-barrier')}#quote-form`} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
          {t.quote}
        </Link>
        <Link href={localeHref(locale, '/noise-barrier')} className="font-medium text-blue-700 hover:underline">
          {t.mfr}
        </Link>
        <Link href={localeHref(locale, '/noise-barrier/products')} className="font-medium text-blue-700 hover:underline">
          {t.products}
        </Link>
      </div>
    </aside>
  );
}
