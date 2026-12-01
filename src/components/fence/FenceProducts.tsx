import Image from 'next/image';
import { Product } from '@/types/product';
import type { FenceCopy } from './content';

/**
 * 产品矩阵：同一条周界上的其余产品。
 *
 * 与品类页的产品卡不同，这里刻意做成紧凑卡并且 target="_blank"：
 * 落地页是广告的一次性会话，点进详情页会丢掉这次会话的完整路径；
 * 开新标签既让人看得到详情，又保留了回填表单的那一页。
 *
 * 358 固定在第一位，标一句「本页主角」—— 广告点进来的人是冲它来的，
 * 把他要的东西排在第一格，其余 7 款是补充而不是替代。
 * 其余按 sort_weight 降序，正好是从「周界安防」到「临时/活动围挡」的观感顺序。
 */
/**
 * 只保留主图确实可用的产品。
 *
 * /uploads/ 下的历史图在服务器清理时丢过一批，DB 仍指向它，
 * 线上直接 404（2026-12-01 实测：stadium-fence-50mm、highway-guardrail-w-beam、
 * explosion-proof-guardrail、heavy-duty-blast-barrier-2.5m 四款全 404）。
 * 落地页是广告页，不能出现灰块，所以这里按路径白名单过滤：
 * 只有 /images/products/ 下的图是随代码发布的，才认为可渲染。
 *
 * 导出给 page 复用，保证结构化数据与可见卡片是同一批产品。
 */
export function pickRenderableFenceProducts(products: Product[]): Product[] {
  return products.filter((p) => (p.images?.[0] || '').startsWith('/images/products/'));
}

export function FenceProducts({
  copy,
  products,
  locale,
  heroSlug,
}: {
  copy: FenceCopy;
  products: Product[];
  locale: string;
  heroSlug: string;
}) {
  const ordered = [...products].sort((a, b) => {
    if (a.slug === heroSlug) return -1;
    if (b.slug === heroSlug) return 1;
    return (b.sortWeight || 0) - (a.sortWeight || 0);
  });

  const viewLabel = copy.productsCta;

  return (
    <section className="bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {copy.productsTitle}
            </h2>
            <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{copy.productsSub}</p>
          </div>
          <a
            href="#quote-form"
            className="shrink-0 text-sm font-semibold text-emerald-700 hover:text-emerald-800 underline underline-offset-4 decoration-emerald-300"
          >
            {copy.ctaPrimary}
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {ordered.map((p) => {
            const name = p.names?.[locale] || p.names?.en || p.slug;
            const cover = p.images?.[0];
            const isHero = p.slug === heroSlug;
            return (
              <a
                key={p.id || p.slug}
                href={`/${locale}/products/${p.slug}`}
                target="_blank"
                rel="noopener"
                className={`group flex flex-col rounded-xl overflow-hidden border transition-colors ${
                  isHero
                    ? 'border-emerald-300 ring-1 ring-emerald-200 bg-emerald-50/30'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : null}
                  {isHero && (
                    <span className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                      358
                    </span>
                  )}
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-[13px] font-semibold text-slate-900 leading-snug line-clamp-2">
                    {name}
                  </h3>
                  <span className="mt-auto pt-2 text-[11px] font-medium text-emerald-700 inline-flex items-center gap-1">
                    {viewLabel}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
