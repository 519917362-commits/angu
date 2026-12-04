import {Metadata} from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {routing} from '@/lib/routing';
import {getSiteConfig, getCatalog} from '@/lib/api';
import {generatePageMeta} from '@/lib/seo-utils';
import {tLabel} from '@/lib/i18n';
import {categoryHref} from '@/lib/pillars';
import {SOLUTIONS, SOLUTIONS_FAQ, type Solution, type L4} from '@/lib/solutions-data';
import {QuoteForm} from '@/components/noise-barrier/QuoteForm';
import type {Product} from '@/types/product';

/**
 * 行业解决方案页（2026-12-03 整改）
 *
 * 旧版问题：9 个方案只有前 3 个默认可见，其余收在 <details> 里；「行业挑战」
 * 全是无出处的统计数字；「实施步骤」写的是勘察/安装/巡检等我们并不提供的服务；
 * 推荐产品只是一排名字；所有 CTA 都跳 /contact，页面自身没有转化入口；
 * 方案配图是 /uploads 下 120–430KB 的 PNG 原图直出。
 *
 * 现版：9 个方案全部展开；每个方案 = 适用说明 + 询价前选型要点 + 在架产品对比表
 * （MOQ / FOB 参考价 / 交期从目录实时读取）+ 品类页与技术文章内链；
 * 页底内嵌报价表单（source=solutions_page）；配图走 next/image 转 WebP。
 */

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: {params: Promise<{locale: string}>}): Promise<Metadata> {
  const {locale} = await params;
  return generatePageMeta('solutions', locale, `/${locale}/solutions`, {ogType: 'article'});
}

const BASE = 'https://www.angumesh.com';

const pick = (o: L4, locale: string) => (o as Record<string, string>)[locale] || o.en;

/** priceRemark 形如 "FOB Tianjin, per m2" → 计价单位 */
const UNIT_LABEL: Record<string, L4> = {
  m2: {en: 'm²', zh: '㎡', vi: 'm²', th: 'ตร.ม.'},
  panel: {en: 'panel', zh: '片', vi: 'tấm', th: 'แผง'},
  roll: {en: 'roll', zh: '卷', vi: 'cuộn', th: 'ม้วน'},
  unit: {en: 'unit', zh: '个', vi: 'bộ', th: 'ชุด'},
  coil: {en: 'coil', zh: '卷', vi: 'cuộn', th: 'ขด'},
  meter: {en: 'm', zh: '米', vi: 'm', th: 'ม.'},
  'linear meter': {en: 'linear m', zh: '延米', vi: 'm dài', th: 'ม. ยาว'},
};

function unitOf(p: Product, locale: string): string {
  const m = (p.priceRemark || '').match(/per ([a-z0-9 ]+?)\s*(?:—|-|$)/i);
  const key = m?.[1]?.trim().toLowerCase();
  const label = key ? UNIT_LABEL[key] : undefined;
  return label ? pick(label, locale) : '';
}

function leadOf(p: Product, locale: string): string {
  const d = (p.leadTimeDays || '').match(/\d+(?:-\d+)?/)?.[0];
  if (!d) return '—';
  const r = d.replace('-', '–');
  return locale === 'zh' ? `${r} 天` : locale === 'vi' ? `${r} ngày` : locale === 'th' ? `${r} วัน` : `${r} days`;
}

function SolutionSection({
  sol,
  locale,
  products,
  image,
  eager,
}: {
  sol: Solution;
  locale: string;
  products: Product[];
  image: string;
  eager: boolean;
}) {
  const t = (en: string, zh: string, vi: string, th: string) =>
    locale === 'zh' ? zh : locale === 'vi' ? vi : locale === 'th' ? th : en;
  const title = pick(sol.title, locale);
  const checks = (sol.checks as Record<string, string[]>)[locale] || sol.checks.en;

  return (
    <article id={sol.slug} className="py-12 border-b border-slate-100 last:border-b-0 scroll-mt-24">
      <div className="grid lg:grid-cols-[300px_1fr] gap-8 lg:gap-10">
        <div>
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden bg-slate-100 shadow-sm">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 300px"
              priority={eager}
              className="object-cover"
            />
          </div>
          <h2 className="mt-5 text-2xl font-bold text-slate-900">{title}</h2>
          <p className="mt-3 text-slate-600 leading-relaxed">{pick(sol.description, locale)}</p>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href={categoryHref(locale, sol.categorySlug)} className="font-semibold text-blue-700 hover:text-blue-800">
              {t('View product range →', '查看该品类产品 →', 'Xem dòng sản phẩm →', 'ดูกลุ่มสินค้า →')}
            </Link>
            <Link href={`/${locale}/blog/${sol.guideSlug}`} className="font-semibold text-slate-700 hover:text-blue-700">
              {t('Read the technical guide →', '阅读技术指南 →', 'Đọc hướng dẫn kỹ thuật →', 'อ่านคู่มือเทคนิค →')}
            </Link>
          </div>
        </div>

        <div className="min-w-0 space-y-7">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-3">
              {t('What to confirm before you request a quote', '询价前需要确认的选型要点', 'Cần xác nhận gì trước khi yêu cầu báo giá', 'สิ่งที่ควรยืนยันก่อนขอใบเสนอราคา')}
            </h3>
            <ul className="space-y-2">
              {checks.map((c, i) => (
                <li key={i} className="flex gap-3 text-slate-700 leading-relaxed">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {products.length > 0 && (
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-3">
                {t('Recommended products', '推荐产品', 'Sản phẩm đề xuất', 'สินค้าที่แนะนำ')}
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[560px] text-sm">
                  <thead className="bg-slate-50 text-left text-slate-600">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">{t('Product', '产品', 'Sản phẩm', 'สินค้า')}</th>
                      <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">MOQ</th>
                      <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">{t('FOB Tianjin from', '天津 FOB 参考价', 'FOB Thiên Tân từ', 'FOB เทียนจิน เริ่มต้น')}</th>
                      <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">{t('Lead time', '交期', 'Thời gian SX', 'ระยะผลิต')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => {
                      const unit = unitOf(p, locale);
                      return (
                        <tr key={p.slug} className="hover:bg-blue-50/40">
                          <td className="px-4 py-3">
                            <Link href={`/${locale}/products/${p.slug}`} className="font-medium text-blue-700 hover:text-blue-800 hover:underline">
                              {p.names[locale] || p.names.en}
                            </Link>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-slate-700">{p.moq ? `${p.moq} ${unit}`.trim() : '—'}</td>
                          <td className="px-4 py-3 whitespace-nowrap text-slate-900 font-semibold">
                            {p.priceUsd ? `US$${p.priceUsd}${unit ? ` / ${unit}` : ''}` : tLabel('价格面议', 'Price on request', locale)}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-slate-700">{leadOf(p, locale)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {t(
                  'Reference prices for the standard specification; the final quote depends on size, coating, quantity and packing.',
                  '参考价对应标准规格，最终报价取决于尺寸、镀层、数量与包装。',
                  'Giá tham khảo cho quy cách tiêu chuẩn; báo giá cuối phụ thuộc kích thước, lớp phủ, số lượng và đóng gói.',
                  'ราคาอ้างอิงสำหรับสเปกมาตรฐาน ราคาสุดท้ายขึ้นกับขนาด การเคลือบ จำนวน และการบรรจุ'
                )}
              </p>
            </div>
          )}

          <a
            href="#quote-form"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            {t('Request a quote for this application →', '获取该方案报价 →', 'Nhận báo giá cho ứng dụng này →', 'ขอใบเสนอราคาสำหรับงานนี้ →')}
          </a>
        </div>
      </div>
    </article>
  );
}

export default async function SolutionsPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = (en: string, zh: string, vi: string, th: string) =>
    locale === 'zh' ? zh : locale === 'vi' ? vi : locale === 'th' ? th : en;

  const [siteConfig, catalog] = await Promise.all([getSiteConfig(), getCatalog()]);
  const config = siteConfig?.config;
  const bySlug = new Map<string, Product>();
  for (const p of catalog?.products || []) bySlug.set(p.slug, p);

  const v = (key: string, fbEn: string, fbZh?: string) => {
    const entry = config?.[key];
    if (!entry) return locale === 'zh' ? (fbZh ?? fbEn) : fbEn;
    return (entry as Record<string, string>)[locale] || entry.en || (locale === 'zh' ? (fbZh ?? fbEn) : fbEn);
  };
  const headerTitle = v('solutions_header_title', 'Engineering Solutions', '工程解决方案');
  const headerSubtitle = v(
    'solutions_header_subtitle',
    'Noise barriers and wire mesh solutions for highway, railway, industrial, bridge, and construction projects.',
    '面向公路、铁路、工业、桥梁与建筑工程的声屏障及丝网解决方案。'
  );
  const headerBreadcrumb = v('solutions_header_breadcrumb', 'Solutions', '解决方案');
  const faqTitle = v('solutions_faq_title', 'Frequently Asked Questions', '常见问题');
  const faqDesc = v('solutions_faq_desc', 'Quick answers to common questions about our wire mesh solutions.', '关于丝网解决方案的常见问题快速解答。');
  const crosslinksTitle = v('solutions_crosslinks_title', 'Explore More', '了解更多');
  const solImage = (slug: string, fallback: string) => {
    const img = v(`solutions_${slug}_image`, fallback, fallback);
    return img.startsWith('/') ? img : fallback;
  };

  const sections = SOLUTIONS.map((sol) => ({
    sol,
    products: sol.productSlugs.map((s) => bySlug.get(s)).filter((p): p is Product => !!p),
  }));
  const productCount = new Set(sections.flatMap((s) => s.products.map((p) => p.slug))).size;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SOLUTIONS_FAQ.map((item) => ({
      '@type': 'Question',
      name: pick(item.q, locale),
      acceptedAnswer: {'@type': 'Answer', text: pick(item.a, locale)},
    })),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: tLabel('首页', 'Home', locale), item: `${BASE}/${locale}`},
      {'@type': 'ListItem', position: 2, name: headerBreadcrumb, item: `${BASE}/${locale}/solutions`},
    ],
  };
  // provider 只引用 layout 里唯一的 Organization 节点，不重复内联机构信息
  const serviceSchema = sections.map(({sol, products}) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: pick(sol.title, locale),
    description: pick(sol.description, locale),
    provider: {'@id': `${BASE}/#organization`},
    serviceType: pick(sol.title, locale),
    areaServed: 'Worldwide',
    url: `${BASE}/${locale}/solutions#${sol.slug}`,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: pick(sol.title, locale),
      itemListElement: products.map((p) => ({
        '@type': 'Offer',
        itemOffered: {'@type': 'Product', name: p.names[locale] || p.names.en, url: `${BASE}/${locale}/products/${p.slug}`},
      })),
    },
  }));
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: tLabel('安固行业解决方案', 'Angu Industry Solutions', locale),
    itemListElement: SOLUTIONS.map((sol, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: pick(sol.title, locale),
      url: `${BASE}/${locale}/solutions#${sol.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(breadcrumbSchema)}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(itemListSchema)}} />
      {serviceSchema.map((s, i) => (
        <script key={`svc-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(s)}} />
      ))}

      {/* ─── Hero ─── */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-16 sm:py-20 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-blue-200 text-sm mb-4">
              <Link href={`/${locale}`} className="hover:text-white transition-colors">{tLabel('首页', 'Home', locale)}</Link>
              <span aria-hidden="true">/</span>
              <span className="text-white">{headerBreadcrumb}</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">{headerTitle}</h1>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">{headerSubtitle}</p>
            <p className="mt-4 text-slate-300 leading-relaxed">
              {t(
                `${SOLUTIONS.length} application areas, ${productCount} catalog products. For each one we list what to confirm before quoting and the matching products with MOQ, FOB Tianjin reference price and lead time — so you can shortlist before you send an enquiry.`,
                `${SOLUTIONS.length} 个应用领域、${productCount} 款在架产品。每个领域列出询价前要确认的选型要点，以及对应产品的起订量、天津 FOB 参考价与交期，方便您先筛选再询价。`,
                `${SOLUTIONS.length} lĩnh vực ứng dụng, ${productCount} sản phẩm trong danh mục. Mỗi lĩnh vực liệt kê những điểm cần xác nhận trước khi hỏi giá và sản phẩm phù hợp kèm MOQ, giá tham khảo FOB Thiên Tân và thời gian sản xuất.`,
                `${SOLUTIONS.length} กลุ่มการใช้งาน ${productCount} สินค้าในแคตตาล็อก แต่ละกลุ่มระบุสิ่งที่ควรยืนยันก่อนขอราคา และสินค้าที่เหมาะสมพร้อม MOQ ราคาอ้างอิง FOB เทียนจิน และระยะเวลาผลิต`
              )}
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="#quote-form" className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500 transition-colors">
                {t('Get a Quote', '获取报价', 'Nhận Báo Giá', 'ขอใบเสนอราคา')}
              </a>
              <Link href={`/${locale}/products`} className="inline-flex items-center rounded-lg border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors">
                {t('Browse All Products', '浏览全部产品', 'Xem Tất Cả Sản Phẩm', 'ดูสินค้าทั้งหมด')}
              </Link>
            </div>
            <ul className="flex flex-wrap gap-2 mt-7">
              {[
                t('ISO 9001 / 14001 / 45001', 'ISO 9001 / 14001 / 45001', 'ISO 9001 / 14001 / 45001', 'ISO 9001 / 14001 / 45001'),
                t('12+ years manufacturing', '12+ 年生产经验', '12+ năm sản xuất', 'ผลิตมา 12+ ปี'),
                t('Exported to 30+ countries', '出口 30+ 国家', 'Xuất khẩu 30+ quốc gia', 'ส่งออก 30+ ประเทศ'),
                t('FOB Tianjin', '天津港 FOB', 'FOB Thiên Tân', 'FOB เทียนจิน'),
              ].map((tag) => (
                <li key={tag} className="bg-white/10 text-white/90 text-xs font-medium px-3 py-1.5 rounded-full border border-white/15">{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── 方案导航 ─── */}
      <nav aria-label={t('Applications', '应用领域', 'Lĩnh vực ứng dụng', 'กลุ่มการใช้งาน')} className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {sections.map(({sol, products}) => (
              <li key={sol.slug}>
                <a
                  href={`#${sol.slug}`}
                  className="flex h-full flex-col justify-between gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm hover:border-blue-300 hover:text-blue-700 transition-colors"
                >
                  <span className="font-medium text-slate-800 leading-snug">{pick(sol.title, locale)}</span>
                  <span className="text-xs text-slate-500">
                    {t(`${products.length} products`, `${products.length} 款产品`, `${products.length} sản phẩm`, `${products.length} สินค้า`)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ─── 方案正文：全部展开 ─── */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {sections.map(({sol, products}, i) => (
            <SolutionSection
              key={sol.slug}
              sol={sol}
              locale={locale}
              products={products}
              image={solImage(sol.slug, sol.image)}
              eager={i === 0}
            />
          ))}
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">{faqTitle}</h2>
            <p className="text-slate-600">{faqDesc}</p>
          </div>
          <div className="space-y-3">
            {SOLUTIONS_FAQ.map((item, i) => (
              <details key={i} className="group bg-white rounded-xl border border-slate-200 overflow-hidden">
                <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer hover:bg-slate-50 transition-colors list-none">
                  <h3 className="text-base font-semibold text-slate-900">{pick(item.q, locale)}</h3>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 group-open:bg-blue-100 flex items-center justify-center" aria-hidden="true">
                    <svg className="w-3.5 h-3.5 text-slate-500 group-open:text-blue-600 group-open:rotate-45 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-slate-700 leading-relaxed">{pick(item.a, locale)}</p>
                </div>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-slate-600">
            {t("Don't see your application? Describe the project in the form below and we will match a product or a custom specification.",
              '没找到您的应用场景？在下方表单描述项目，我们会匹配合适产品或定制规格。',
              'Không thấy ứng dụng của bạn? Mô tả dự án trong form bên dưới, chúng tôi sẽ đề xuất sản phẩm hoặc quy cách tùy chỉnh.',
              'ไม่พบการใช้งานของคุณ? อธิบายโครงการในแบบฟอร์มด้านล่าง เราจะแนะนำสินค้าหรือสเปกที่ผลิตตามสั่ง')}
          </p>
        </div>
      </section>

      {/* ─── 页内报价表单 ─── */}
      <QuoteForm
        locale={locale}
        source="solutions_page"
        productInterest="Engineering solution"
        waText="Hello, I would like a quotation for my project (from the Solutions page)."
      />

      {/* ─── Cross-links ─── */}
      <nav aria-label={tLabel('页面导航', 'Page navigation', locale)} className="bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="text-center text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">{crosslinksTitle}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              {href: 'products', en: 'All Products', zh: '全部产品', vi: 'Tất Cả Sản Phẩm', th: 'สินค้าทั้งหมด'},
              {href: 'noise-barrier', en: 'Noise Barriers', zh: '声屏障', vi: 'Tấm Chắn Ồn', th: 'แผงกั้นเสียง'},
              {href: 'service', en: 'Our Services', zh: '我们的服务', vi: 'Dịch Vụ', th: 'บริการของเรา'},
              {href: 'about', en: 'About Us', zh: '关于我们', vi: 'Về Chúng Tôi', th: 'เกี่ยวกับเรา'},
              {href: 'blog', en: 'Blog', zh: '行业博客', vi: 'Blog', th: 'บล็อก'},
            ].map((link) => (
              <Link
                key={link.href}
                href={`/${locale}/${link.href}`}
                className="px-5 py-2.5 bg-slate-50 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-colors"
              >
                {pick(link, locale)}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
