import Image from 'next/image';
import type { FenceCopy } from './content';

/**
 * 围栏落地页首屏。
 *
 * 设计取舍：
 * - H1 第一个词就是广告主词「358 Anti-Climb Fence」，让访客在 0.5 秒内确认
 *   「点的广告和这页是同一件事」，这是降低跳出率最直接的一招；
 * - 价格、起订量、交期三件事放在首屏可见范围内：B2B 采购最先判断的是
 *   「这个供应商的量级跟我合不合」，藏在第三屏等于让人滚一遍页面才知道；
 * - 两个 CTA 都留在本页（#quote-form / #specs），不跳 /contact ——
 *   付费流量一旦分流到第二个页面，Ads 的落地页维度会被拆成两条，样本被稀释；
 * - 图片用变电站实拍，不是渲染图：这条产品线的买家会盯着照片判断
 *   「压条怎么上的、立柱多粗」，渲染图在这件事上没有说服力。
 */
export function FenceHero({ copy }: { copy: FenceCopy }) {
  return (
    <section className="relative overflow-hidden bg-[#080d12] text-white">
      {/* 背景：细网格 + 两团光，呼应「网片」这个产品本身 */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute -top-40 -right-24 w-[38rem] h-[38rem] rounded-full bg-emerald-500/12 blur-[120px]" />
      <div className="absolute -bottom-52 -left-24 w-[32rem] h-[32rem] rounded-full bg-sky-500/10 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">
          {/* 左：主张 */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-400/25 text-emerald-300 text-[11px] sm:text-xs tracking-wide uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {copy.badge}
            </span>

            <h1 className="mt-5 text-[1.75rem] leading-[1.18] sm:text-4xl sm:leading-[1.15] lg:text-[2.85rem] lg:leading-[1.1] font-extrabold tracking-tight">
              {copy.h1}
            </h1>

            <p className="mt-4 text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {copy.sub}
            </p>

            {/* 价格锚点：amber 在这套深色里对比最强，且不像红色那样带警告意味 */}
            <div className="mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-amber-400/25 bg-amber-400/[0.07] px-3.5 py-2.5">
              <span className="text-amber-300 text-[13px] sm:text-sm font-semibold leading-snug">
                {copy.priceLine}
              </span>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href="#quote-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-[#062016] font-bold rounded-lg transition-colors text-sm sm:text-[15px] shadow-lg shadow-emerald-500/20"
              >
                {copy.ctaPrimary}
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#specs"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/20 font-semibold rounded-lg transition-colors text-sm sm:text-[15px]"
              >
                {copy.ctaSecondary}
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {copy.trust.map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-400">
                  <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* 右：实拍图 + 参数卡 */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden ring-1 ring-white/12 shadow-2xl">
              <Image
                src="/images/products/anti-climb-fence-358.jpg"
                alt={copy.heroAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              {/* 底部压暗，让浮在上面的参数卡读得清 */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d12]/70 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-5 left-2 right-2 sm:left-auto sm:-left-5 sm:right-auto sm:bottom-5 grid grid-cols-3 divide-x divide-slate-200 rounded-xl bg-white px-2 py-3 shadow-xl ring-1 ring-black/5 sm:px-3">
              {copy.heroStats.map((s) => (
                <div key={s.label} className="px-1.5 sm:px-3 text-center">
                  <div className="text-[12px] sm:text-base font-extrabold text-slate-900 whitespace-nowrap leading-tight">
                    {s.value}
                  </div>
                  {/* 11px 是这三格的下限：它们承担「网孔/丝径/锌层」三个数字的口径说明，
                      9px 在手机上基本读不出来，等于把论证白写了。（slate-500 在卡片白底 4.76:1，达标） */}
                  <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
