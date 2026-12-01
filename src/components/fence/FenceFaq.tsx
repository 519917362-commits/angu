import { ChevronDown } from 'lucide-react';
import type { FenceCopy } from './content';

/**
 * 常见问题。
 *
 * 用原生 <details>：不依赖 JS，首屏之后的内容不会被客户端水合拖慢，
 * 而且答案文本始终在 DOM 里，和页面底部的 FAQPage 结构化数据一字不差
 * （Google 要求结构化数据与可见内容一致）。
 *
 * 第一条默认展开：广告点进来的人多数在问 MOQ 和交期，
 * 让他不用点第一下就看见答案，是这一块唯一能省的摩擦。
 */
export function FenceFaq({ copy }: { copy: FenceCopy }) {
  return (
    <section className="bg-slate-50 border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {copy.faqTitle}
        </h2>

        <div className="mt-7 divide-y divide-slate-200 border-t border-slate-200">
          {copy.faq.map((item, i) => (
            <details key={item.q} open={i === 0} className="group py-1">
              <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-4 text-[15px] font-semibold text-slate-900 hover:text-emerald-700 transition-colors [&::-webkit-details-marker]:hidden">
                <span className="leading-snug">{item.q}</span>
                <ChevronDown className="w-4 h-4 shrink-0 mt-0.5 text-slate-400 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-4 pr-8 text-[13.5px] sm:text-sm text-slate-600 leading-relaxed">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
