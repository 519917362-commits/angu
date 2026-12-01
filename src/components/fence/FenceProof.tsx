import type { FenceCopy } from './content';

/**
 * 首屏下方的工厂实力条。
 *
 * 位置紧跟 Hero：广告点进来的人最先要判断「这是工厂还是贸易商」，
 * 四个数字（年数 / 厂房 / 产能 / 国家数）比一段自我介绍有用得多。
 * 顶部留出 pt-16，是为了避开 Hero 那张浮在图片下沿的参数卡。
 */
export function FenceProof({ copy }: { copy: FenceCopy }) {
  return (
    <section className="bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 sm:pt-14 sm:pb-12">
        <p className="text-center text-[11px] sm:text-xs uppercase tracking-[0.18em] text-slate-500 font-semibold">
          {copy.proofTitle}
        </p>
        <dl className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-4">
          {copy.proofStats.map((s) => (
            <div key={s.label} className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {s.value}
                </span>
                <span className="block mt-1 text-[11px] sm:text-xs text-slate-500">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
