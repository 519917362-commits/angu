import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getCatalog} from '@/lib/api';
import {generatePageMeta} from '@/lib/seo-utils';
import {industryCopy, industryProducts, industrySlugs, type Industry} from '@/lib/noiseBarrierIndustries';
import {locales, type Locale} from '@/lib/routing';
import {COMPANY} from '@/lib/company';

export const revalidate = 300;
export const dynamicParams = false;

type Props = {params: Promise<{locale: Locale; industry: Industry}>};

const labels = {
  en: {
    home: 'Home', pillar: 'Noise barriers', design: 'Design checks for this site', models: 'Recommended panels and specifications', model: 'Model', height: 'Barrier height', loss: 'Insertion loss', moq: 'Minimum order (m²)', lead: 'Production (days)', brief: 'What to send for a project review', quote: 'Request a project quote', faq: 'Buyer questions', more: 'Other applications', cost: 'Read the cost guide', acoustic: 'Read the insertion loss guide', note: 'Catalog specifications are for comparison. Confirm acoustic performance at your receiver positions and the current production schedule before ordering.',
    questions: [
      ['What is a noise barrier?', 'It is a screen placed between a noise source and a location that needs protection. It can use opaque, transparent or absorptive panels, depending on the site.'],
      ['How do noise barriers work?', 'They obstruct the direct sound path. Sound can still travel over the top or around the ends; gaps can also reduce the benefit. Insertion loss is the difference in sound level at the same receiver with and without the barrier.'],
      ['What affects the price?', 'Compare panel material, dimensions, supports, packing and delivery separately. A panel-only quote is not the same as a complete installed system.'],
      ['Which specifications should I confirm?', 'Use the catalog table to shortlist models, then confirm the target at the receiver, panel and post details, wind loads and the test documents required by your project.'],
    ],
  },
  zh: {
    home: '首页', pillar: '声屏障', design: '现场设计核对事项', models: '推荐面板与规格', model: '型号', height: '屏障高度', loss: '插入损失', moq: '起订量（m²）', lead: '生产交期（天）', brief: '询价前需要哪些资料', quote: '获取项目报价', faq: '采购常见问题', more: '其他应用场景', cost: '阅读造价指南', acoustic: '阅读插入损失指南', note: '目录规格用于选型比较。下单前请确认项目受声点的声学表现和当前排产。',
    questions: [
      ['什么是声屏障？', '声屏障是布置在噪声源和需要保护的区域之间的屏体，可按现场需要采用不透明、透明或吸声面板。'],
      ['声屏障如何降噪？', '它遮挡声音的直达路径。声音仍会绕过顶部和两端，也可能从缝隙传过；插入损失是在同一受声点比较安装前后声级的差值。'],
      ['哪些因素影响价格？', '分别核对面板材质和尺寸、支撑件、包装及运输。屏体单价不能直接当成整套系统的安装价。'],
      ['选型时需要确认什么规格？', '先按目录表筛选型号，再确认受声点降噪目标、面板与立柱详图、风荷载及项目需要的测试资料。'],
    ],
  },
  vi: {
    home: 'Trang chủ', pillar: 'Tấm chắn ồn', design: 'Kiểm tra thiết kế tại hiện trường', models: 'Mẫu đề xuất và thông số', model: 'Mẫu', height: 'Chiều cao', loss: 'Suy hao chèn', moq: 'Đặt tối thiểu (m²)', lead: 'Sản xuất (ngày)', brief: 'Thông tin cần gửi để xem xét dự án', quote: 'Yêu cầu báo giá', faq: 'Câu hỏi khi mua', more: 'Ứng dụng khác', cost: 'Xem hướng dẫn chi phí', acoustic: 'Xem hướng dẫn suy hao chèn', note: 'Thông số danh mục dùng để so sánh. Hãy xác nhận hiệu quả tại điểm thu và lịch sản xuất trước khi đặt hàng.',
    questions: [
      ['Tấm chắn ồn là gì?', 'Đó là vách đặt giữa nguồn ồn và khu vực cần bảo vệ. Có thể dùng tấm kín, tấm trong suốt hoặc tấm hút âm tùy hiện trường.'],
      ['Tấm chắn ồn hoạt động thế nào?', 'Vách che đường truyền âm trực tiếp. Âm vẫn có thể đi qua đỉnh, đầu vách và các khe. Suy hao chèn là chênh lệch mức âm tại cùng điểm thu trước và sau khi lắp vách.'],
      ['Yếu tố nào ảnh hưởng đến giá?', 'So sánh riêng vật liệu, kích thước tấm, kết cấu đỡ, đóng gói và giao hàng. Báo giá riêng tấm không phải là giá hệ thống đã lắp đặt.'],
      ['Cần xác nhận thông số nào?', 'Lọc mẫu theo bảng danh mục, sau đó xác nhận mục tiêu tại điểm thu, chi tiết tấm và trụ, tải gió và tài liệu thử nghiệm dự án yêu cầu.'],
    ],
  },
  th: {
    home: 'หน้าแรก', pillar: 'แผงกั้นเสียง', design: 'สิ่งที่ต้องตรวจในแบบหน้างาน', models: 'รุ่นแนะนำและข้อมูลจำเพาะ', model: 'รุ่น', height: 'ความสูง', loss: 'ค่าการสูญเสียจากการแทรก', moq: 'ขั้นต่ำ (ตร.ม.)', lead: 'ระยะผลิต (วัน)', brief: 'ข้อมูลที่ควรส่งเพื่อประเมินโครงการ', quote: 'ขอใบเสนอราคา', faq: 'คำถามของผู้ซื้อ', more: 'การใช้งานอื่น', cost: 'อ่านคู่มือต้นทุน', acoustic: 'อ่านคู่มือค่าการสูญเสียจากการแทรก', note: 'ใช้ข้อมูลในแค็ตตาล็อกเพื่อเปรียบเทียบ ควรยืนยันผลที่จุดรับเสียงและกำหนดผลิตก่อนสั่งซื้อ',
    questions: [
      ['แผงกั้นเสียงคืออะไร?', 'เป็นแผงที่ติดตั้งระหว่างแหล่งเสียงกับพื้นที่ที่ต้องการป้องกัน เลือกแผงทึบ โปร่งใส หรือดูดซับเสียงตามหน้างาน'],
      ['แผงกั้นเสียงทำงานอย่างไร?', 'แผงบังทางเดินเสียงโดยตรง แต่เสียงยังอ้อมขอบบน ปลายแผง หรือผ่านช่องได้ ค่าการสูญเสียจากการแทรกคือผลต่างระดับเสียง ณ จุดรับเดิมก่อนและหลังติดตั้ง'],
      ['ราคาเปลี่ยนตามอะไร?', 'ควรแยกต้นทุนวัสดุและขนาดแผง โครงรองรับ บรรจุภัณฑ์ และการส่งมอบ ราคาเฉพาะแผงไม่เท่ากับราคาระบบพร้อมติดตั้ง'],
      ['ต้องตรวจสเปกใดก่อนเลือก?', 'คัดรุ่นจากตารางก่อน แล้วตรวจเป้าหมายที่จุดรับเสียง รายละเอียดแผงและเสา แรงลม และเอกสารทดสอบตามที่โครงการกำหนด'],
    ],
  },
};

export function generateStaticParams() {
  return industrySlugs.map((industry) => ({industry}));
}

function valid(locale: Locale, industry: Industry) {
  return locales.includes(locale) && industrySlugs.includes(industry);
}

export async function generateMetadata({params}: Props) {
  const {locale, industry} = await params;
  if (!valid(locale, industry)) notFound();
  const c = industryCopy(locale, industry);
  return generatePageMeta('solutions', locale, `/${locale}/industries/${industry}`, {title: c.title, description: c.intro});
}

export default async function IndustryPage({params}: Props) {
  const {locale, industry} = await params;
  if (!valid(locale, industry)) notFound();
  const c = industryCopy(locale, industry);
  const t = labels[locale];
  const {products} = await getCatalog();
  const models = industryProducts[industry].flatMap((slug) => {
    const p = products.find((p) => p.slug === slug && p.categorySlug === 'noise-barrier');
    return p ? [p] : [];
  });
  const prefix = `/${locale}`;
  const path = `${prefix}/industries/${industry}`;
  const base = COMPANY.siteUrl;
  const name = (p: (typeof models)[number]) => p.names?.[locale] || p.names?.en || p.slug;
  const breadcrumbs = [[t.home, prefix], [t.pillar, `${prefix}/noise-barrier`], [c.title, path]];
  const schema = {'@context': 'https://schema.org', '@graph': [
    {'@type': 'BreadcrumbList', itemListElement: breadcrumbs.map(([name, href], i) => ({'@type': 'ListItem', position: i + 1, name, item: `${base}${href}`}))},
    ...(models.length ? [{'@type': 'ItemList', itemListElement: models.map((p, i) => ({'@type': 'ListItem', position: i + 1, name: name(p), url: `${base}${prefix}/products/${p.slug}`}))}] : []),
    {'@type': 'FAQPage', mainEntity: t.questions.map(([name, text]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text}}))},
  ]};
  return <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8" data-component="industry-guide">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}} />
    <nav aria-label={t.pillar} className="mb-6 flex flex-wrap gap-x-3 text-sm text-slate-600">
      <Link href={prefix}>{t.home}</Link><span aria-hidden="true">/</span><Link href={`${prefix}/noise-barrier`}>{t.pillar}</Link>
    </nav>
    <header className="rounded-2xl bg-slate-900 px-6 py-10 text-white sm:px-10">
      <p className="text-sm font-semibold text-sky-200">Angu Wire Mesh</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-5xl">{c.title}</h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-200">{c.intro}</p>
    </header>
    <section className="mt-10 max-w-3xl" data-component="industry-design">
      <h2 className="text-2xl font-bold text-slate-900">{t.design}</h2><p className="mt-3 leading-relaxed text-slate-700">{c.design}</p>
    </section>
    {models.length > 0 && <section className="mt-10" data-component="industry-specifications">
      <h2 id="model-specifications" className="text-2xl font-bold text-slate-900">{t.models}</h2>
      <div role="region" aria-labelledby="model-specifications" tabIndex={0} className="mt-4 overflow-x-auto rounded-xl border border-slate-200 focus-visible:outline-2 focus-visible:outline-blue-600">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-slate-100"><tr>{[t.model, t.height, t.loss, t.moq, t.lead].map((v) => <th key={v} scope="col" className="px-4 py-3">{v}</th>)}</tr></thead>
          <tbody className="divide-y divide-slate-200">{models.map((p) => <tr key={p.slug}>
            <th scope="row" className="px-4 py-3"><Link className="text-blue-700 hover:underline" href={`${prefix}/products/${p.slug}`}>{name(p)}</Link></th>
            <td className="px-4 py-3">{p.specifications?.panelHeight || p.specifications?.totalHeight || '—'}</td>
            <td className="px-4 py-3">{p.specifications?.insertionLoss || '—'}</td>
            <td className="px-4 py-3">{p.moq || '—'}</td>
            <td className="px-4 py-3">{p.leadTimeDays?.trim() || '—'}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-700">{t.note}</p>
    </section>}
    <section className="mt-10 rounded-xl bg-slate-100 p-6" data-component="industry-quote-brief">
      <h2 className="text-2xl font-bold text-slate-900">{t.brief}</h2><p className="mt-3 max-w-3xl text-slate-700">{c.brief}</p>
      <Link href={`${prefix}/noise-barrier#quote-form`} className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-4 font-semibold text-white hover:bg-blue-800">{t.quote}</Link>
    </section>
    <section className="mt-10 max-w-3xl" data-component="industry-faq">
      <h2 className="text-2xl font-bold text-slate-900">{t.faq}</h2>
      <dl className="mt-4 space-y-5">{t.questions.map(([q, a]) => <div key={q}><dt className="font-semibold text-slate-900">{q}</dt><dd className="mt-1 leading-relaxed text-slate-700">{a}</dd></div>)}</dl>
      <div className="mt-5 flex flex-wrap gap-4 text-blue-700 underline">
        <Link href={`${prefix}/blog/noise-barrier-cost-per-square-meter`}>{t.cost}</Link>
        <Link href={`${prefix}/blog/noise-barrier-insertion-loss-design`}>{t.acoustic}</Link>
      </div>
    </section>
    <section className="mt-10 border-t border-slate-200 pt-7" data-component="related-industries">
      <h2 className="text-xl font-bold text-slate-900">{t.more}</h2>
      <ul className="mt-3 flex flex-wrap gap-4">{industrySlugs.filter((slug) => slug !== industry).map((slug) => <li key={slug}><Link className="text-blue-700 underline" href={`${prefix}/industries/${slug}`}>{industryCopy(locale, slug).title}</Link></li>)}</ul>
    </section>
  </article>;
}
