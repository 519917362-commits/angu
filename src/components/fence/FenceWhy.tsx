import { Factory, Layers, ShieldCheck, Ruler } from 'lucide-react';
import type { FenceCopy } from './content';

const ICONS = [Layers, Factory, ShieldCheck, Ruler];

/**
 * 价值主张：四张卡回答「为什么是 358」和「为什么是这家」。
 *
 * 卡片顺序即说服顺序：先讲产品为什么难被破（Layers），再讲为什么我们能
 * 稳定复制（Factory），再讲细节件（ShieldCheck），最后降低决策门槛（Ruler）。
 */
export function FenceWhy({ copy }: { copy: FenceCopy }) {
  return (
    <section className="bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {copy.whyTitle}
          </h2>
          <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{copy.whySub}</p>
        </div>

        <div className="mt-9 grid sm:grid-cols-2 auto-rows-fr gap-4 sm:gap-5">
          {copy.why.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={item.title}
                className="relative bg-white rounded-xl border border-slate-200/80 p-5 sm:p-6 hover:border-emerald-300/70 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-emerald-700" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15px] sm:text-base font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="absolute top-4 right-5 text-[11px] font-bold text-slate-200 tabular-nums"
                >
                  0{i + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
