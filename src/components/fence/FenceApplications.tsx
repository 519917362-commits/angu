import { Zap, Server, Lock, Plane, Fuel, Droplets } from 'lucide-react';
import type { FenceCopy } from './content';

const ICONS = [Zap, Server, Lock, Plane, Fuel, Droplets];

/**
 * 应用场景。
 *
 * 放深色区块是有意的：前面两块（实力条、价值主张）都是浅色，
 * 到这里需要一个视觉停顿，把「这是给谁用的」单独讲清楚，
 * 否则整页会变成一条没有节奏的长列表。
 *
 * 每个场景只写一句「为什么这里必须用 358」，不写产品参数——
 * 参数在上一块刚刚讲完，重复只会让人往下滚得更快。
 */
export function FenceApplications({ copy }: { copy: FenceCopy }) {
  return (
    <section className="bg-[#080d12] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{copy.appTitle}</h2>
          <p className="mt-3 text-[15px] text-slate-400 leading-relaxed">{copy.appSub}</p>
        </div>

        {/* auto-rows-fr：六格文案长短不一，不拉平行高会出现「第二排高一头」 */}
        <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-x-5 gap-y-6">
          {copy.applications.map((app, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={app.title}
                className="group rounded-xl border border-white/[0.08] bg-white/[0.03] p-5 hover:bg-white/[0.055] hover:border-emerald-400/25 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center">
                  <Icon className="w-[18px] h-[18px] text-emerald-400" strokeWidth={1.8} />
                </div>
                <h3 className="mt-3.5 text-[15px] font-bold leading-snug">{app.title}</h3>
                <p className="mt-2 text-[13px] text-slate-400 leading-relaxed">{app.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
