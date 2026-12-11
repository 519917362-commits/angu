import Link from 'next/link';
import type { Product } from '@/types/product';
import { localeHref } from '@/lib/routing';
import { industryCopy, industrySlugs } from '@/lib/noiseBarrierIndustries';

/**
 * 声屏障落地页 · 选型速览（SEO v2 方案 C-01 / 6.1 / 8.1）。
 *
 * 为什么加这一块：
 * - /en/noise-barrier 平均排名 23.9，首屏只有 H1 + 参数徽章，没有一段能被直接引用的
 *   「这是什么 / 有哪几种 / 怎么选」的正文。Google 与 AI 摘要都缺可抽取的答案段。
 * - 9 款型号散在产品矩阵卡片里，买家看不到横向对比（高度 / 插入损失 / 起订量 / 交期 / 价格）。
 * - 支柱页 → 造价、插入损失两篇文章的内链只在页尾，权重传递弱（方案 8.1 要求正文内链）。
 *
 * 数据口径（不得编造）：
 * - 价格、起订量：读 catalog（与产品页同源，后台调价自动跟随）。
 * - 高度、插入损失和交期：读完整目录的 specifications 与 leadTimeDays，缺失时不估算。
 * - 不写 EN 1793 认证：站内只有 GB/T 19889 / ISO 717 的规格口径，EN 1793 仅「按询盘提供对应版本资料」。
 */

const PURCHASE_NOTE: Record<string, string> = {
  en: 'Minimum orders and production lead times vary by model. Use the row for your chosen model; confirm custom configurations and shipping separately.',
  zh: '起订量和生产交期按型号区分，以所选型号对应的表格行作为参考；非标规格与运输时间另行确认。',
  vi: 'Số lượng tối thiểu và thời gian sản xuất thay đổi theo mẫu. Xem dòng của mẫu đã chọn và xác nhận riêng cấu hình tùy chỉnh và thời gian vận chuyển.',
  th: 'ยอดสั่งขั้นต่ำและระยะเวลาผลิตแตกต่างกันตามรุ่น ให้ดูแถวของรุ่นที่เลือกและยืนยันสเปกพิเศษกับระยะเวลาขนส่งแยกต่างหาก',
};

/** 表格行序：先公路/通用，再桥梁轨道，最后高价型号 */
const ORDER = [
  'highway-noise-barrier-3m',
  'metal-upright-noise-barrier',
  'bridge-noise-barrier',
  'rail-transit-noise-barrier',
  'factory-noise-barrier-4m',
  'equipment-noise-barrier-2.5m',
  'metal-bent-curved-noise-barrier',
  'transparent-acrylic-glass-noise-barrier',
  'fully-enclosed-noise-barrier',
];

type Copy = {
  label: string;
  h2: string;
  p1: string;
  p2: string;
  synonyms?: string;
  tableTitle: string;
  cols: [string, string, string, string, string, string];
  days: string;
  note: string;
  costLink: string;
  ilLink: string;
  allLink: string;
  quote: string;
};

const COPY: Record<string, Copy> = {
  en: {
    label: 'Selection guide',
    h2: 'Noise barrier manufacturer for highway, bridge and rail projects',
    p1: 'Angu Wire Mesh manufactures metal, transparent and rail noise barriers for overseas road, bridge, metro and industrial projects. The range covers absorptive metal panels, curved-top barriers, transparent acrylic/PC panels, 3 m highway noise barriers, rail transit noise barriers, factory perimeter walls and fully enclosed sound tunnels.',
    p2: 'If you are comparing suppliers, price per square meter is only one check. Confirm the acoustic target, panel height, post spacing, wind load, base sealing and container loading — and ask for the acoustic test documentation for the standard your project uses.',
    tableTitle: 'Nine models at a glance',
    cols: ['Model', 'Height', 'Insertion loss, dB(A)', 'MOQ', 'Lead time', 'From, FOB Tianjin'],
    days: 'days',
    note: 'Indicative panel price per m², FOB Tianjin; posts, freight and installation are quoted per project. Insertion loss is a typical range — the real figure depends on wall height and receiver position.',
    costLink: 'What changes noise barrier cost per square meter',
    ilLink: 'How noise barrier insertion loss is calculated',
    allLink: 'Compare all noise barrier products',
    quote: 'Get a project quote',
  },
  zh: {
    label: '选型速览',
    h2: '声屏障厂家：公路、桥梁、轨道交通隔音屏障',
    p1: '安固丝网为海外公路、桥梁、地铁与工业项目生产金属、透明与轨道交通声屏障，型号涵盖吸声金属板、弧形顶声屏障、透明亚克力/PC 板、3 米公路声屏障、轨道交通声屏障、厂界隔音墙与全封闭声屏障。',
    p2: '比较供应商时，每平方米单价只是其中一项。还要确认降噪目标、屏体高度、立柱间距、风荷载、底部密封和装柜方案，并索取与项目所用标准对应的声学检测资料。',
    synonyms: '常见中文叫法包括：声屏障、隔音屏障、噪音屏障、隔聲屏障、隔音牆、公路声屏障、桥梁透明声屏障、轨道交通声屏障。海外华语客户搜索时常同时使用简体和繁体表达，这些叫法指的是同一类道路、桥梁和轨道降噪产品。',
    tableTitle: '9 款型号一览',
    cols: ['型号', '高度', '插入损失 dB(A)', '起订量', '交期', 'FOB 天津起价'],
    days: '天',
    note: '价格为每平方米屏体参考价（FOB 天津），立柱、运费与安装按项目报价。插入损失为典型区间，实际数值取决于屏障高度与受声点位置。',
    costLink: '声屏障每平方米价格由什么决定',
    ilLink: '声屏障插入损失怎么算',
    allLink: '查看全部声屏障产品对比',
    quote: '获取项目报价',
  },
  vi: {
    label: 'Hướng dẫn chọn loại',
    h2: 'Tấm chắn ồn cho cao tốc, cầu và đường sắt',
    p1: 'Angu Wire Mesh sản xuất tường chắn âm kim loại, trong suốt và đường sắt cho các dự án đường bộ, cầu, metro và công nghiệp ở nước ngoài: tấm kim loại hút âm, tường đỉnh cong, tấm acrylic/PC trong suốt, tường chắn âm cao tốc 3 m, tường chắn âm đường sắt, tường bao nhà máy và hầm cách âm kín.',
    p2: 'Khi so sánh nhà cung cấp, giá mỗi m² chỉ là một tiêu chí. Hãy xác nhận mục tiêu giảm ồn, chiều cao tấm, khoảng cách trụ, tải trọng gió, kín chân tường và phương án đóng container — và yêu cầu tài liệu thử nghiệm âm học theo tiêu chuẩn dự án áp dụng.',
    tableTitle: '9 mẫu tóm tắt',
    cols: ['Mẫu', 'Chiều cao', 'Giảm ồn, dB(A)', 'MOQ', 'Giao hàng', 'Từ, FOB Thiên Tân'],
    days: 'ngày',
    note: 'Giá tham khảo tấm chắn mỗi m², FOB Thiên Tân; trụ, cước biển và lắp đặt báo theo dự án. Độ giảm ồn là khoảng điển hình — giá trị thực phụ thuộc chiều cao tường và vị trí điểm nhận.',
    costLink: 'Giá tường chắn âm mỗi m² phụ thuộc vào gì',
    ilLink: 'Cách tính độ giảm ồn (insertion loss)',
    allLink: 'So sánh tất cả mẫu tường chắn âm',
    quote: 'Nhận báo giá dự án',
  },
  th: {
    label: 'คู่มือเลือกรุ่น',
    h2: 'แผงกั้นเสียงสำหรับทางหลวง สะพาน และระบบราง',
    p1: 'Angu Wire Mesh ผลิตแผงกั้นเสียงโลหะ แผงโปร่งใส และแผงสำหรับระบบรางให้โครงการถนน สะพาน รถไฟฟ้า และอุตสาหกรรมในต่างประเทศ ครอบคลุมแผงโลหะดูดซับเสียง แผงปลายโค้ง แผงอะคริลิก/PC โปร่งใส แผงกั้นเสียงทางหลวง 3 ม. แผงกั้นเสียงระบบราง กำแพงรอบโรงงาน และอุโมงค์กันเสียงแบบปิด',
    p2: 'เมื่อเปรียบเทียบผู้ผลิต ราคาต่อตารางเมตรเป็นเพียงข้อเดียว ควรยืนยันเป้าหมายการลดเสียง ความสูงแผง ระยะเสา แรงลม การปิดรอยต่อฐาน และแผนบรรจุตู้คอนเทนเนอร์ พร้อมขอเอกสารผลทดสอบเสียงตามมาตรฐานที่โครงการใช้',
    tableTitle: 'สรุป 9 รุ่น',
    cols: ['รุ่น', 'ความสูง', 'ค่าลดเสียง dB(A)', 'MOQ', 'ระยะผลิต', 'เริ่มต้น FOB เทียนจิน'],
    days: 'วัน',
    note: 'ราคาอ้างอิงของแผงต่อ ตร.ม. FOB เทียนจิน เสา ค่าขนส่ง และการติดตั้งเสนอราคาตามโครงการ ค่าลดเสียงเป็นช่วงทั่วไป ค่าจริงขึ้นกับความสูงกำแพงและตำแหน่งผู้รับเสียง',
    costLink: 'ราคากำแพงกันเสียงต่อ ตร.ม. ขึ้นกับอะไร',
    ilLink: 'วิธีคำนวณค่าลดเสียง (insertion loss)',
    allLink: 'เปรียบเทียบแผงกั้นเสียงทุกรุ่น',
    quote: 'ขอใบเสนอราคาโครงการ',
  },
};

export function SelectionGuide({ locale, products }: { locale: string; products: Product[] }) {
  const c = COPY[locale] || COPY.en;
  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const rows = ORDER.map((s) => bySlug.get(s)).filter((p): p is Product => !!p);

  return (
    <section id="selection-guide" className="py-14 sm:py-16 bg-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-blue-600">{c.label}</p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">{c.h2}</h2>
        <div className="mt-5 space-y-4 text-slate-700 leading-relaxed max-w-4xl">
          <p>{c.p1}</p>
          <p>{c.p2}</p>
          {c.synonyms && <p className="text-slate-600">{c.synonyms}</p>}
        </div>

        {rows.length > 0 && (
          <>
            <h3 className="mt-10 text-lg font-bold text-slate-900">{c.tableTitle}</h3>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
              <table className="min-w-[720px] w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    {c.cols.map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((p) => {
                    const s = p.specifications;
                    const name = p.names?.[locale] || p.names?.en || p.slug;
                    return (
                      <tr key={p.slug} className="hover:bg-slate-50">
                        <th scope="row" className="px-4 py-3 font-medium text-slate-900">
                          <Link href={localeHref(locale, `/products/${p.slug}`)} className="text-blue-700 hover:underline">
                            {name}
                          </Link>
                        </th>
                        <td className="px-4 py-3 whitespace-nowrap">{s?.panelHeight || s?.totalHeight || '—'}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{s?.insertionLoss?.replace(/\s*dB\(A\)/i, '') || '—'}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{p.moq ? `${p.moq} m²` : '—'}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{p.leadTimeDays?.trim() ? `${p.leadTimeDays.trim().replace(/\s*[-–]\s*/g, '–')} ${c.days}` : '—'}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{p.priceUsd ? `USD ${p.priceUsd}/m²` : '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-700 leading-relaxed">{PURCHASE_NOTE[locale] || PURCHASE_NOTE.en}</p>
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">{c.note}</p>
          </>
        )}

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industrySlugs.map((slug) => (
            <li key={slug}>
              <Link href={localeHref(locale, `/industries/${slug}`)} className="flex min-h-11 items-center rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-slate-50">
                {industryCopy(locale, slug).title}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <Link href={localeHref(locale, '/blog/noise-barrier-cost-per-square-meter')} className="text-blue-700 font-medium hover:underline">
            {c.costLink} →
          </Link>
          <Link href={localeHref(locale, '/blog/noise-barrier-insertion-loss-design')} className="text-blue-700 font-medium hover:underline">
            {c.ilLink} →
          </Link>
          <Link href={localeHref(locale, '/noise-barrier/products')} className="text-blue-700 font-medium hover:underline">
            {c.allLink} →
          </Link>
          <a href="#quote-form" className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold">
            {c.quote}
          </a>
        </div>
      </div>
    </section>
  );
}
