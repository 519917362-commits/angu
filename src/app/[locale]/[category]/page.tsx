import { routing, LANDING_PAGE_SLUGS } from '@/lib/routing';
import { PILLAR_SLUGS, type PillarSlug } from '@/lib/pillars';
import { buildCategoryMetadata, CategoryPageView } from '@/components/category/CategoryPageView';

/**
 * 品类支柱页：/en/gabion、/en/wire-mesh、/en/slope-protection、
 * /en/natural-disaster-protection（× 四语）。
 *
 * 有独立定制落地页的品类不在这里：noise-barrier 在 /noise-barrier，
 * fence 在 /fence（静态段优先于本动态段），产品分类页各自放在
 * app/[locale]/{slug}/products。generateStaticParams 必须把它们滤掉，
 * 否则会去生成一个永远被静态页面遮蔽的路径。
 */

// 页面级 revalidate：与 fetch 级的 REVALIDATE_SECONDS 保持一致。
// stale-while-revalidate 的窗口在 next.config.ts 的 expireTime 里配
// （Next 16 已废弃路由级 expireTime，写在这里不生效）。
export const revalidate = 300;

export const dynamicParams = false;

export function generateStaticParams() {
  const routed = PILLAR_SLUGS.filter(
    (s) => !(LANDING_PAGE_SLUGS as readonly string[]).includes(s)
  );
  return routing.locales.flatMap((locale) =>
    routed.map((category) => ({ locale, category }))
  );
}

type PageProps = { params: Promise<{ locale: string; category: string }> };

export async function generateMetadata({ params }: PageProps) {
  const { locale, category } = await params;
  return buildCategoryMetadata(category as PillarSlug, locale);
}

export default async function PillarPage({ params }: PageProps) {
  const { locale, category } = await params;
  return <CategoryPageView slug={category as PillarSlug} locale={locale} />;
}
