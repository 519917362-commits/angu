import { Check } from 'lucide-react';
import type { FenceCopy } from './content';

/**
 * 358 规格表。
 *
 * 为什么用真表格而不是卡片：这页的访客里有相当一部分是工程师，
 * 他们会把这张表逐行对着招标文件核。拆成卡片后列宽不齐、行高不一，
 * 扫读效率反而下降。
 *
 * 桌面分两栏是为了不让表格拉成一条 12 行的长条——这个页面后面还有
 * 应用场景和报价表单，规格区块占满两屏会把转化点推得太远。
 */
export function FenceSpec({ copy }: { copy: FenceCopy }) {
  return (
    <section id="specs" className="bg-white border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {copy.specTitle}
          </h2>
          <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{copy.specSub}</p>
        </div>

        <div className="mt-9 grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-12 items-start">
          {/* 规格表：单栏到底。分两栏时左右行高对不齐，工程师逐行核对反而费劲。 */}
          <div className="rounded-xl border border-slate-200 overflow-hidden">
            <table className="w-full text-[13.5px] sm:text-sm">
              <caption className="sr-only">{copy.specTitle}</caption>
              <tbody className="divide-y divide-slate-100">
                {copy.specRows.map(([label, value], i) => (
                  <tr key={label} className={`align-top ${i % 2 === 1 ? 'bg-slate-50/60' : ''}`}>
                    <th
                      scope="row"
                      className="text-left font-medium text-slate-500 py-2.5 pl-4 pr-3 w-[36%] leading-snug"
                    >
                      {label}
                    </th>
                    <td className="text-slate-900 py-2.5 pr-4 leading-snug font-medium">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 选项 + 包装说明 */}
          <div className="space-y-5">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-5">
              <h3 className="text-sm font-bold text-slate-900">{copy.optionsTitle}</h3>
              <ul className="mt-3 space-y-2.5">
                {copy.options.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-[13px] text-slate-600 leading-relaxed">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-[12.5px] text-slate-500 leading-relaxed px-1">{copy.specNote}</p>

            <a
              href="#quote-form"
              className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              {copy.ctaPrimary}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
