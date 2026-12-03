import type { Metadata } from 'next';
import { routing, NOINDEX_LANDING_SLUGS } from '@/lib/routing';
import { getSiteConfig, getCatalog } from '@/lib/api';
import { COMPANY } from '@/lib/company';
import { whatsappNumber } from '@/lib/channels';
import { getFenceCopy } from '@/components/fence/content';
import { FenceHero } from '@/components/fence/FenceHero';
import { FenceProof } from '@/components/fence/FenceProof';
import { FenceWhy } from '@/components/fence/FenceWhy';
import { FenceApplications } from '@/components/fence/FenceApplications';
import { FenceSpec } from '@/components/fence/FenceSpec';
import { FenceProducts, pickRenderableFenceProducts } from '@/components/fence/FenceProducts';
import { FenceFaq } from '@/components/fence/FenceFaq';
import { FenceFinalCta } from '@/components/fence/FenceFinalCta';
// 报价表单与声屏障落地页共用同一个组件（收件链路、蜜罐、转化上报只有一份实现），
// 来源标识由 props 注入，两个品类的线索在后台与 Ads 里可以分开统计。
import { QuoteForm } from '@/components/noise-barrier/QuoteForm';

/**
 * 护栏网 Google Ads 落地页：/{locale}/fence
 *
 * 与 /{locale}/fence/products 分工：
 * - 本页 = 广告落地页，只服务「点广告进来、要一个准确报价」这一件事；
 * - 分类页 = 站内选型入口，仍走与其他品类相同的 CategoryPageView 模板。
 *
 * 为什么不用 [category] 动态段：静态段优先，落地页要接管 /fence 这个地址，
 * 分类页就得挪到 /fence/products（与声屏障完全同一套安排）。
 *
 * 页面刻意不出现全站导航：Header/Footer 由 isLandingPage() 切成极简模式，
 * 付费流量在站内闲逛的每一步都是浪费的点击成本。
 */

export const revalidate = 300;

/** 只生成四语，不接受任意动态段 */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const BASE_URL = COMPANY.siteUrl;

/** 本页对应的品类 slug。是否 noindex 由 routing.ts 的 NOINDEX_LANDING_SLUGS 决定 */
const PAGE_SLUG = 'fence';

/** 首屏主推产品：整页的论证、规格表、结构化数据都以它为准 */
const HERO_SLUG = 'anti-climb-fence-358';

/**
 * 已下线但静态数据里还留着的 SKU。
 * 它们在 proxy.ts 里配了 301，落地页不该再把流量导过去。
 */
const RETIRED_SLUGS = ['stage-barrier-1.2m-aluminum', 'isolation-fence-50mm'];

const SEO: Record<string, { title: string; description: string; keywords: string }> = {
  en: {
    title: '358 Anti-Climb Fence Manufacturer | $26/m² FOB China',
    description:
      '358 anti-climb fence from $26/m² FOB Tianjin: 76.2 × 12.7 mm mesh, 4.0 mm wire welded at every intersection, HDG 240 g/m². MOQ 100 m², 20-day lead time.',
    keywords:
      '358 anti-climb fence, anti climb fence, 358 mesh fence, 358 security fence, welded mesh fence manufacturer, airport perimeter fence, prison fence, substation fence, anti-climb fence price, security fencing supplier China, BS 1722-14, EN 10244-2, hot dip galvanized fence panel',
  },
  zh: {
    title: '358 防攀爬护栏网厂家 — 机场/变电站/监狱周界 | 安固',
    description:
      '358 防攀爬护栏网 $26/m² 起（FOB 天津）：网孔 76.2×12.7mm、丝径 4.0mm 满焊、热镀锌 240g/m²。100m² 起订，定金后 20 天交货，ISO 9001 工厂直供。',
    keywords:
      '358 防攀爬护栏网, 防攀爬护栏网, 358 护栏网, 安防护栏网, 机场围界, 监狱围栏, 变电站围栏, 焊接网片护栏, 护栏网厂家, 护栏网价格, 热镀锌护栏网, BS 1722-14, EN 10244-2',
  },
  vi: {
    title: 'Hàng rào chống leo 358 — nhà máy xuất khẩu | Angu',
    description:
      'Hàng rào chống leo 358 từ $26/m² FOB Thiên Tân: ô 76,2 × 12,7 mm, dây 4,0 mm hàn mọi điểm, mạ kẽm nhúng nóng 240 g/m². MOQ 100 m², giao 20 ngày.',
    keywords:
      'hàng rào chống leo 358, hàng rào chống leo, lưới hàn 358, hàng rào an ninh, hàng rào sân bay, hàng rào nhà tù, hàng rào trạm biến áp, nhà sản xuất hàng rào Trung Quốc, giá hàng rào chống leo, BS 1722-14, EN 10244-2',
  },
  th: {
    title: 'รั้วกันปีน 358 — ผู้ผลิตโรงงานจีน | Angu',
    description:
      'รั้วกันปีน 358 เริ่ม $26/m² FOB เทียนจิน: ตาข่าย 76.2 × 12.7 มม. ลวด 4.0 มม. เชื่อมทุกจุด ชุบกัลวาไนซ์ร้อน 240 g/m² MOQ 100 m² ส่ง 20 วัน',
    keywords:
      'รั้วกันปีน 358, รั้วกันปีน, ตาข่ายเชื่อม 358, รั้วความปลอดภัย, รั้วสนามบิน, รั้วเรือนจำ, รั้วสถานีไฟฟ้า, ผู้ผลิตรั้วจีน, ราคารั้วกันปีน, BS 1722-14, EN 10244-2',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = SEO[locale] || SEO.en;
  const ogImage = `${BASE_URL}/images/products/anti-climb-fence-358.jpg`;
  const path = `/${locale}/fence`;

  const ogLocaleMap: Record<string, string> = {
    en: 'en_US', zh: 'zh_CN', vi: 'vi_VN', th: 'th_TH',
  };

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    // 只接广告流量，不进自然索引：本页与 /{locale}/fence/products 抢同一批词，
    // 而落地页刻意做薄（单一 SKU、无选型），留在索引里只会与分类页内耗。
    // follow 保持 true —— noindex 不挡链接权重传递，也不影响 Ads 投放。
    // 名单在 routing.ts，sitemap.xml 读同一份，恢复索引只改那里一处。
    robots: {
      index: !(NOINDEX_LANDING_SLUGS as readonly string[]).includes(PAGE_SLUG),
      follow: true,
    },
    alternates: {
      canonical: `${BASE_URL}${path}`,
      languages: Object.fromEntries([
        ['x-default', `${BASE_URL}/en/fence`],
        ...routing.locales.map((l) => [l, `${BASE_URL}/${l}/fence`]),
      ]),
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${BASE_URL}${path}`,
      type: 'website',
      locale: ogLocaleMap[locale] || 'en_US',
      alternateLocale: Object.entries(ogLocaleMap)
        .filter(([l]) => l !== locale)
        .map(([, v]) => v),
      images: [{ url: ogImage, width: 842, height: 842, alt: 'Angu 358 anti-climb fence panel' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
  };
}

export default async function FenceLandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = getFenceCopy(locale);

  const [catalog, siteConfig] = await Promise.all([
    // 落地页只渲染产品图/名/短描述，不需要正文与规格大字段
    getCatalog({ light: true }),
    getSiteConfig(),
  ]);

  const allFence = (catalog?.products || []).filter(
    (p: any) => (p.categorySlug || p.category_slug) === 'fence' && !RETIRED_SLUGS.includes(p.slug)
  );
  const renderable = pickRenderableFenceProducts(allFence);

  // 联系方式：与全站同一份 site_config，缺失时回落到公司常量
  const cfg = siteConfig?.config || ({} as Record<string, any>);
  const getCfg = (key: string): string => {
    const v = cfg[key];
    if (!v) return '';
    if (typeof v === 'object') return (v as Record<string, string>)[locale] || (v as Record<string, string>).en || '';
    return String(v);
  };
  const email = getCfg('email') || 'annie@angumesh.com';
  const phone = getCfg('phone') || '+86 188 0318 9797';
  const whatsapp = whatsappNumber(getCfg('whatsapp') || getCfg('phone')) || '8618803189797';

  // FAQ JSON-LD：与页面上可见的问答同源（都来自 content.ts），
  // 两边不一致会触发 Search Console 的「结构化数据与内容不符」
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const homeLabels: Record<string, string> = {
    en: 'Home', zh: '首页', vi: 'Trang chủ', th: 'หน้าแรก',
  };
  const crumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeLabels[locale] || 'Home', item: `${BASE_URL}/${locale}` },
      { '@type': 'ListItem', position: 2, name: copy.breadcrumb, item: `${BASE_URL}/${locale}/fence` },
    ],
  };

  // 产品列表：只用可渲染的那批，避免给 Google 提交指向 404 图片的节点
  const itemListLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: copy.productsTitle,
    itemListElement: renderable.map((p: any, i: number) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Thing',
        name: p.names?.[locale] || p.names?.en || p.slug,
        description: p.shortDescriptions?.[locale] || p.shortDescriptions?.en || '',
        image: p.images?.[0] ? `${BASE_URL}${p.images[0]}` : undefined,
        url: `${BASE_URL}/${locale}/products/${p.slug}`,
      },
    })),
  };

  // 主推 SKU 的 Product：ItemList 里的 Thing 只能说明「有这些产品」，
  // 带价格的 Product + AggregateOffer 才是富结果会抓的东西（产品详情页一直有，落地页之前漏了）。
  // 价格与起订量都从目录取，不写死，避免改库后结构化数据与页面报价脱节。
  const heroProduct = renderable.find((p: any) => p.slug === HERO_SLUG);
  const heroPrice = Number(heroProduct?.priceUsd) || 26;
  const heroMoq = Number(heroProduct?.moq) || 100;
  const productLd = heroProduct
    ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: heroProduct.names?.[locale] || heroProduct.names?.en || '358 Anti-Climb Fence Panel',
        description:
          heroProduct.shortDescriptions?.[locale] || heroProduct.shortDescriptions?.en || '',
        image: heroProduct.images?.[0] ? `${BASE_URL}${heroProduct.images[0]}` : undefined,
        sku: heroProduct.sku || HERO_SLUG,
        brand: { '@type': 'Brand', name: 'Angu Wire Mesh' },
        manufacturer: { '@id': `${BASE_URL}/#organization` },
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'USD',
          lowPrice: heroPrice,
          highPrice: heroPrice,
          offerCount: 1,
          availability: 'https://schema.org/InStock',
          // MTK = 平方米（UN/CEFACT 计量单位码），与页面 $/m² 口径一致
          eligibleQuantity: { '@type': 'QuantitativeValue', minValue: heroMoq, unitCode: 'MTK' },
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: heroPrice,
            priceCurrency: 'USD',
            unitCode: 'MTK',
          },
        },
      }
    : null;

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      {productLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      )}

      {/* 1. 首屏：主词 + 价格锚点 + 双 CTA */}
      <FenceHero copy={copy} />

      {/* 2. 工厂实力：回答「你是工厂还是贸易商」 */}
      <FenceProof copy={copy} />

      {/* 3. 价值主张：为什么是 358、为什么是这家 */}
      <FenceWhy copy={copy} />

      {/* 4. 应用场景：让访客对号入座 */}
      <FenceApplications copy={copy} />

      {/* 5. 规格表：工程师逐行核对的地方 */}
      <FenceSpec copy={copy} />

      {/* 6. 产品矩阵：同一条周界上的其余 7 款 */}
      <FenceProducts copy={copy} products={renderable} locale={locale} heroSlug={HERO_SLUG} />

      {/* 7. 报价表单：看完产品就是最自然的报价时机 */}
      <QuoteForm
        locale={locale}
        whatsapp={whatsapp}
        email={email}
        source="google_ads_fence"
        productInterest="358 Anti-Climb Fence"
        productSlug={HERO_SLUG}
        categorySlug="fence"
        waText={copy.waText}
      />

      {/* 8. FAQ：填表前最后的疑虑 */}
      <FenceFaq copy={copy} />

      {/* 9. 收口 CTA */}
      <FenceFinalCta copy={copy} whatsapp={whatsapp} email={email} phone={phone} />
    </main>
  );
}
