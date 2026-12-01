import { Check, Mail, MessageCircle, Phone } from 'lucide-react';
import type { FenceCopy } from './content';

/**
 * 底部收口 CTA。
 *
 * 三个通道并排：回到表单、WhatsApp、邮件/电话。
 * 不放第二个表单 —— 同一页两个表单会让「提交」埋点重复计，
 * 也会让人犹豫「我刚填的那个算不算」。
 */
export function FenceFinalCta({
  copy,
  whatsapp,
  email,
  phone,
}: {
  copy: FenceCopy;
  whatsapp: string;
  email: string;
  phone: string;
}) {
  const waDigits = whatsapp.replace(/[^0-9]/g, '');
  const tel = phone.replace(/[^0-9+]/g, '');

  return (
    <section className="bg-[#080d12] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold tracking-tight leading-tight">
              {copy.finalTitle}
            </h2>
            <p className="mt-4 text-[15px] text-slate-400 leading-relaxed max-w-xl">{copy.finalSub}</p>

            <ul className="mt-6 space-y-2.5">
              {copy.finalPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[13.5px] text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.5} />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <a
              href="#quote-form"
              className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-emerald-500 hover:bg-emerald-400 text-[#062016] font-bold rounded-lg transition-colors text-[15px] shadow-lg shadow-emerald-500/20"
            >
              {copy.ctaPrimary}
              <span aria-hidden="true">→</span>
            </a>

            <a
              href={`https://wa.me/${waDigits}?text=${encodeURIComponent(copy.waText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-semibold rounded-lg transition-colors text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={`mailto:${email}?subject=${encodeURIComponent('358 anti-climb fence enquiry')}`}
                className="flex items-center justify-center gap-2 px-3 py-3 rounded-lg border border-white/10 hover:border-white/25 text-[12.5px] text-slate-300 hover:text-white transition-colors truncate"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{email}</span>
              </a>
              <a
                href={`tel:${tel}`}
                className="flex items-center justify-center gap-2 px-3 py-3 rounded-lg border border-white/10 hover:border-white/25 text-[12.5px] text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span className="truncate">{phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
