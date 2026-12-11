import { locales as fullLocales, NOINDEX_LANDING_SLUGS } from '@/lib/routing';
import { availableBlogLocales } from '@/lib/blog-locales';
import { REVALIDATE_SECONDS, SITE_DATA_TAG } from '@/lib/api';
import { PILLAR_SLUGS } from '@/lib/pillars';
import { industrySlugs } from '@/lib/noiseBarrierIndustries';

const BACKEND = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const BASE_URL = 'https://www.angumesh.com';

interface Product {
  slug: string;
  createdAt?: string;
  updatedAt?: string;
  images?: string[];
  /** 与 images 同序的逐图 alt，键为语种 */
  imageAlts?: Record<string, string[]>;
  names?: Record<string, string>;
}
interface BlogPost {
  slug: string;
  updated_at?: string;
  publish_time?: string;
  created_at?: string;
  content_en?: string | null;
  content_zh?: string | null;
  content_vi?: string | null;
  content_th?: string | null;
}
interface Category { slug: string }

// Safe date formatting (YYYY-MM-DD)
function fmtDate(d: string | undefined): string | undefined {
  if (!d) return undefined;
  const m = d.match(/^\d{4}-\d{2}-\d{2}/);
  return m ? m[0] : undefined;
}

function xhtmlLink(rel: string, hreflang: string, href: string): string {
  return `    <xhtml:link rel="${rel}" hreflang="${hreflang}" href="${href}" />`;
}

// alt 里会出现 & < > 与引号，直接拼进 XML 会让整份 sitemap 解析失败，
// 一旦解析失败 Google 会丢弃全部 URL，不只是这一条。
function escXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// 图片扩展（sitemap-image）。GSC 里这个站的曝光大头是图片搜索词，
// 但此前 sitemap 一个 image:image 都没有，图片只能靠页面抓取被动发现。
function imageBlock(loc: string, title?: string): string {
  const lines = [`    <image:image>`, `      <image:loc>${escXml(loc)}</image:loc>`];
  // Google 建议 image:title 控制在 200 字符内
  if (title) lines.push(`      <image:title>${escXml(title.slice(0, 200))}</image:title>`);
  lines.push(`    </image:image>`);
  return lines.join('\n');
}

function urlBlock(opts: {
  locale: string;
  path: string;
  changefreq: string;
  priority: string;
  lastmod?: string;
  /** hreflang 互指范围，默认四个全量语种 */
  altLocales?: readonly string[];
  /** 图片扩展；loc 必须是绝对 URL */
  images?: { loc: string; title?: string }[];
}): string {
  const altLocales = opts.altLocales ?? fullLocales;
  const lines: string[] = [`  <url>`];
  const loc = `${BASE_URL}/${opts.locale}${opts.path}`;
  lines.push(`    <loc>${loc}</loc>`);
  // hreflang: self + all other locales
  // 自引用（hreflang 指向自己）是 Google 的硬性要求：缺自引用的 alternate 簇
  // 会被整簇忽略，等于 hreflang 白写。之前这里有一句 `if (l === opts.locale) continue`，
  // 和上一行注释正好相反，把自引用全跳过了。
  for (const l of altLocales) {
    lines.push(xhtmlLink('alternate', l, `${BASE_URL}/${l}${opts.path}`));
  }
  lines.push(xhtmlLink('alternate', 'x-default', `${BASE_URL}/en${opts.path}`));
  lines.push(`    <changefreq>${opts.changefreq}</changefreq>`);
  lines.push(`    <priority>${opts.priority}</priority>`);
  if (opts.lastmod) {
    lines.push(`    <lastmod>${opts.lastmod}</lastmod>`);
  }
  if (opts.images?.length) {
    for (const img of opts.images) lines.push(imageBlock(img.loc, img.title));
  }
  lines.push(`  </url>`);
  return lines.join('\n');
}

export async function GET() {
  // Fetch live data
  let products: Product[] = [];
  let blogPosts: BlogPost[] = [];
  let categories: Category[] = [];
  try {
    const [catRes, blogRes] = await Promise.all([
      fetch(`${BACKEND}/api/catalog`, {
        next: { revalidate: REVALIDATE_SECONDS, tags: [SITE_DATA_TAG] },
      }),
      // limit 必须显式给大值：后端 /api/blog-posts 默认只返回 10 条，
      // 文章超过 10 篇后其余会静默漏出 sitemap。
      fetch(`${BACKEND}/api/blog-posts?limit=500`, {
        next: { revalidate: REVALIDATE_SECONDS, tags: [SITE_DATA_TAG] },
      }),
    ]);
    if (catRes.ok) {
      const catData = await catRes.json();
      categories = catData.categories || [];
      products = catData.products || [];
    }
    if (blogRes.ok) {
      const blogData = await blogRes.json();
      blogPosts = blogData.posts || blogData || [];
    }
  } catch {
    /* silent */
  }

  // lastmod for static pages — use the date of the last significant site update
  // 手维常量：只有静态页面的可见文案真的改了才动它。写成 new Date() 会让每次
  // 构建都刷新全部 lastmod，Google 会把这种「天天全站更新」当成噪音而忽略该字段。
  const SITE_LASTMOD = '2026-11-03';

  // 按路径单独覆盖 lastmod。
  // 有些页面的正文不在数据库里，而是写在代码里（声屏障 FAQ 在 src/lib/noiseBarrierFaq.ts，
  // 分类页 meta 与 FAQ 在 src/lib/pillars.ts）。改这些文件不会更新任何 DB 行的 updated_at，
  // 也就不会反映到 sitemap —— Google 读到 11-03 就认为「没变，不用回来」，改了等于白改。
  // 所以每次动这两处内容，必须在这里补一条日期。
  const PATH_LASTMOD: Record<string, string> = {
    '/noise-barrier': '2026-12-03', // SEO v2：选型速览（定义段 + 9 款对比表 + 简繁同义词）
    '/noise-barrier/products': '2026-11-28', // metaDesc 改写 + 补 FAQ
    '/solutions': '2026-12-03', // 整改：9 方案全展开 + 选型要点 + 产品对比表 + 页内报价表单
  };

  const pages: [string, string, string][] = [
    ['', 'weekly', '1.0'],
    ['/products', 'daily', '0.9'],
    ['/service', 'weekly', '0.8'],
    ['/solutions', 'weekly', '0.9'],
    ['/blog', 'weekly', '0.8'],
    ['/service/faq', 'monthly', '0.7'],
    ['/download', 'monthly', '0.6'],
    ['/about', 'monthly', '0.7'],
    ['/contact', 'monthly', '0.7'],
    ['/noise-barrier', 'weekly', '0.9'],
    // 声屏障的产品分类页：与落地页分工不同（分类页管选型，落地页管工厂与案例），
    // 两张都要收录，否则从导航点进去的分类页永远进不了索引。
    ['/noise-barrier/products', 'weekly', '0.9'],
    // 护栏网 /fence 自 2026-12-01 起与声屏障同构：/fence 是广告落地页，
    // 分类页在 /fence/products。落地页已 noindex（见 routing.ts 的
    // NOINDEX_LANDING_SLUGS），所以只收录分类页。
    ['/fence/products', 'weekly', '0.9'],
    // 品类支柱页（/gabion、/fence、/wire-mesh、/slope-protection、/natural-disaster-protection）。
    // noindex 的落地页必须排除：sitemap 收录 + 页面 noindex 是互相矛盾的信号，
    // GSC 会报「已提交的网址被 noindex 标记」，也浪费抓取预算。
    ...(PILLAR_SLUGS as readonly string[])
      .filter((s) => !(NOINDEX_LANDING_SLUGS as readonly string[]).includes(s))
      .map((s) => [`/${s}`, 'weekly', '0.9'] as [string, string, string]),
    // /privacy 页面自身输出 noindex（法务页不需要排名），不应出现在 sitemap 里：
    // sitemap 收录 + 页面 noindex 是互相矛盾的信号，会浪费抓取预算并拉低 sitemap 可信度。
    ['/terms', 'yearly', '0.3'],
  ];

  const urls: string[] = [];

  for (const locale of fullLocales) {
    // Static pages — all get site lastmod
    for (const [path, freq, pri] of pages) {
      urls.push(urlBlock({
        locale,
        path,
        changefreq: freq,
        priority: pri,
        lastmod: PATH_LASTMOD[path] ?? SITE_LASTMOD,
      }));
    }
    for (const industry of industrySlugs) {
      urls.push(urlBlock({locale, path: `/industries/${industry}`, changefreq: 'monthly', priority: '0.8'}));
    }
    // Category filter pages (/products?category=xx) 不进 sitemap：
    // 这些页面的 canonical 指向 /products，提交它们与 canonical 自相矛盾且浪费抓取配额
    // Product detail pages — use updatedAt or createdAt
    for (const product of products) {
      // 图片扩展：绝对 URL + 该语种的逐图 alt（缺省回退产品名）。
      // alt 与页面图库同源，改图后不必再单独维护一份图片描述。
      const alts = product.imageAlts?.[locale] || [];
      const productName = product.names?.[locale] || '';
      const imgs = (product.images || [])
        .filter((src) => typeof src === 'string' && src.length > 0)
        .slice(0, 12)
        .map((src, i) => ({
          loc: src.startsWith('http') ? src : `${BASE_URL}${src}`,
          title: alts[i] || productName,
        }));
      urls.push(urlBlock({
        locale,
        path: `/products/${product.slug}`,
        changefreq: 'weekly',
        priority: '0.7',
        lastmod: fmtDate(product.updatedAt || product.createdAt) || SITE_LASTMOD,
        images: imgs,
      }));
    }
    // Blog detail pages — use updated_at or publish_time or created_at
    // 只收录该语种真有正文的文章：长文类文章多数只有 en（部分有 zh），
    // vi / th 的正文是英文回落，提交进 sitemap 等于自报重复内容。
    for (const post of blogPosts) {
      const translated = availableBlogLocales(post);
      if (!translated.includes(locale)) continue;
      urls.push(urlBlock({
        locale,
        path: `/blog/${post.slug}`,
        changefreq: 'monthly',
        priority: '0.7',
        lastmod: fmtDate(post.updated_at || post.publish_time || post.created_at) || SITE_LASTMOD,
        // hreflang 同样只用真实译文，否则整簇互指会被 Google 忽略
        altLocales: translated,
      }));
    }
  }

  const ns = [
    'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    'xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset ${ns.join('\n  ')}>
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
