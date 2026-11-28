import {
  MESH_PER_M3,
  PER_METRE_ROWS,
  REFERENCE_INSTALLED_HIGH,
  REFERENCE_INSTALLED_LOW,
  REFERENCE_MESH_RATE,
  fmt,
  type MeshRowKey,
} from '@/lib/gabion-cost';

/**
 * 石笼成本文章的「换算附录」。
 *
 * 为什么放在代码里而不是正文（DB）：
 * 这四张表全是算出来的（网面/m³、每延米、规格倍率），
 * 写进正文就是第二次硬编码价格，改一次挂牌价要同步改四个语种的正文。
 * 放在组件里，基准价从产品接口取，表格随价格自动变。
 *
 * 它回答的是 GSC 里那三个真实查询单位：
 * - gabion wall cost per cubic meter（31 次曝光，第 10.8 位）→ 第一节
 * - gabion wall cost per metre（9 次曝光，第 13.4 位）→ 第二节
 * - gabion price per m2（文章已覆盖，但三个「平米」从未区分）→ 第二节末
 * 第三节把「重型箱为什么报到 115 美元」用倍率连乘讲透，
 * 让 45 美元的标准箱与 115 美元的重型箱不再是两个互相矛盾的数字。
 */

interface SpecRow {
  key: 'standard' | 'zinc275' | 'galfan' | 'wire30' | 'pvc' | 'wire34' | 'heavy';
  factor: number;
}

const SPEC_ROWS: SpecRow[] = [
  {key: 'standard', factor: 1},
  {key: 'zinc275', factor: 1.08},
  {key: 'galfan', factor: 1.15},
  {key: 'wire30', factor: 1.23},
  {key: 'pvc', factor: 1.3},
  {key: 'wire34', factor: 1.58},
  {key: 'heavy', factor: 1.58 * 1.08 * 1.3},
];

interface AppendixCopy {
  h2Calc: string;
  calcLead: string;
  calcFormula: string;
  colUnitType: string;
  colMeshPerUnit: string;
  colVolume: string;
  colMeshPerM3: string;
  colBoxPerM3: string;
  unitNames: Record<MeshRowKey, string>;
  calcNote: string;
  exampleH3: string;
  colLine: string;
  colBasis: string;
  colUsd: string;
  exampleRows: {label: string; basis: string; value: string}[];
  rowTotal: string;
  rowPerM3: string;
  exampleNote: string;
  h2Metre: string;
  metreLead: string;
  metreFormula: string;
  colHeight: string;
  colBase: string;
  colVolumePerM: string;
  colPerMetre: string;
  colFace: string;
  metreNote: string;
  h3SquareMetres: string;
  squareMetreItems: {label: string; value: string; desc: string}[];
  h2Spec: string;
  specLead: string;
  colSpec: string;
  colFactor: string;
  colPerBox: string;
  colPerM2: string;
  specRows: Record<SpecRow['key'], string>;
  baseNote: string;
  specNote: string;
}

const COPY: Record<string, AppendixCopy> = {
  en: {
    h2Calc: 'Cost per cubic metre: the calculation',
    calcLead:
      'Gabion quotes arrive in three units — per box, per square metre of mesh, and per cubic metre of wall — and mixing them is the most common source of a 30% budgeting error. The conversion is arithmetic:',
    calcFormula: 'cost per m³ = (m² of mesh per m³ × mesh rate) + stone + geotextile + labour + margin',
    colUnitType: 'Unit',
    colMeshPerUnit: 'Mesh per unit',
    colVolume: 'Volume per unit',
    colMeshPerM3: 'Mesh per m³',
    colBoxPerM3: 'Boxes per m³ at $7/m²',
    unitNames: {
      box2x1x1: '2×1×1 m box',
      box1p5x1x1: '1.5×1×1 m box',
      box1x1x1: '1×1×1 m box',
      box2x1x0p5: '2×1×0.5 m box',
      mattress6x2x0p3: '6×2×0.3 m mattress',
    },
    calcNote:
      'Two things fall out of this table. The same mesh rate swings box cost per m³ by 52% between a 2×1×1 m box and a 0.3 m mattress — so specify the deepest unit the design allows. The other is that a mesh rate on its own tells you nothing: two quotes 30–60% apart are usually 2.7 mm against 3.0–3.4 mm wire, or 240 g/m² against 60 g/m² of zinc. Ask for the coated-mass test before comparing them.',
    exampleH3: 'Worked example: a 20 m³ wall in Southeast Asia',
    colLine: 'Line',
    colBasis: 'Basis',
    colUsd: 'USD',
    exampleRows: [
      {label: 'Boxes', basis: '20 m³ × 5.5 m²/m³ = 110 m² × $4.1–5.6', value: '451–616'},
      {label: 'Stone fill', basis: '22 m³ loose × $20–26', value: '440–572'},
      {label: 'Geotextile', basis: '40 m² of wall face × $2.5–3.0', value: '100–120'},
      {label: 'Labour and plant', basis: '20 m³ × $15–18', value: '300–360'},
    ],
    rowTotal: 'Total',
    rowPerM3: 'Per m³ of wall',
    exampleNote:
      'That lands inside the USD 55–95/m³ band for the region — which is the check to run on any quote before trusting it, including ours. If your total comes out below the band, a line is missing or a specification has been shortened. Switch the same wall to 3.4 mm wire and 275 g/m² and it runs USD 1,520–2,210, or 76–110/m³: a 60% swing on wire and zinc alone.',
    h2Metre: 'Cost per running metre',
    metreLead: 'Budgets are usually set per linear metre of wall, not per cubic metre. One multiplication converts it:',
    metreFormula: 'cost per m = wall height × base width × cost per m³',
    colHeight: 'Wall height',
    colBase: 'Base width',
    colVolumePerM: 'm³ per m',
    colPerMetre: `$ per m (at ${REFERENCE_INSTALLED_LOW}–${REFERENCE_INSTALLED_HIGH}/m³)`,
    colFace: `$/m² face at $${REFERENCE_INSTALLED_LOW}`,
    metreNote:
      'Base width is taken as 0.55 × height — a 1:6 face batter with a toe key, typical for a 2–6 m retaining wall on normal ground. Your engineer’s section governs: a wall carrying a surcharge, or built on soft ground, will be wider and dearer per metre.',
    h3SquareMetres: 'Three different square metres',
    squareMetreItems: [
      {
        label: 'Mesh m²',
        value: 'USD 4–11',
        desc: 'What the factory sells, and the only figure that appears on a gabion invoice. Standard 2.7 mm sits at the bottom of the band, 3.4 mm and PVC at the top.',
      },
      {
        label: 'Wall-face m²',
        value: 'USD 55–90 installed',
        desc: 'What a contractor bills for a 2 m high wall — the number in a civil or landscaping estimate.',
      },
      {
        label: 'Ground m²',
        value: 'not a gabion unit',
        desc: 'If a quote is priced on plan area, ask which section and thickness it assumes. Without them the unit means nothing.',
      },
    ],
    h2Spec: 'What each specification change adds',
    specLead:
      'Four levers move the price, and they multiply rather than add. Applied to a standard 2×1×1 m box:',
    colSpec: 'Specification',
    colFactor: 'Multiplier',
    colPerBox: 'USD per box',
    colPerM2: 'USD per m² of mesh',
    specRows: {
      standard: '2.7 mm wire, 240 g/m² zinc — standard',
      zinc275: '275 g/m² zinc',
      galfan: 'Galfan Zn-5% Al, 255 g/m²',
      wire30: '3.0 mm wire, 240 g/m²',
      pvc: 'PVC coated over 240 g/m²',
      wire34: '3.4 mm wire, 240 g/m²',
      heavy: '3.4 mm + 275 g/m² + PVC',
    },
    baseNote:
      'Figures below start from our current listed price for the 2×1×1 m box. Most published market ranges of USD 68–115 for the same size describe the last row or near it, not the standard build.',
    specNote:
      'The last row is where the USD 68–115 range quoted for a “2×1×1 m box” comes from: the same box with thicker wire, heavier zinc, PVC and non-standard lacing. Two buyers comparing a $45 box against a $115 box are usually not comparing the same object.',
  },

  zh: {
    h2Calc: '每立方米造价：怎么算',
    calcLead:
      '石笼报价有三个单位——按件、按网面平米、按墙体立方——混着用是预算算错三成的最常见原因。换算其实只是算术：',
    calcFormula: '每 m³ 造价 =（每 m³ 用网面 m² × 网面单价）+ 石料 + 土工布 + 人工 + 管理费',
    colUnitType: '箱型',
    colMeshPerUnit: '单件网面',
    colVolume: '单件容积',
    colMeshPerM3: '每 m³ 用网面',
    colBoxPerM3: '每 m³ 网箱价（按 7 美元/m²）',
    unitNames: {
      box2x1x1: '2×1×1m 网箱',
      box1p5x1x1: '1.5×1×1m 网箱',
      box1x1x1: '1×1×1m 网箱',
      box2x1x0p5: '2×1×0.5m 网箱',
      mattress6x2x0p3: '6×2×0.3m 护垫',
    },
    calcNote:
      '这张表能看出两件事。一是同一份网面报价，2×1×1m 网箱与 0.3m 护垫的每 m³ 网箱成本相差 52%——设计允许的前提下，尽量选厚箱。二是网面单价本身说明不了什么：两份报价差三到六成，通常只是 2.7mm 对 3.0–3.4mm 丝径，或者 240 g/m² 对 60 g/m² 锌层。比价之前先要镀层重量检测报告。',
    exampleH3: '算例：东南亚一堵 20 m³ 的墙',
    colLine: '项目',
    colBasis: '算法',
    colUsd: '美元',
    exampleRows: [
      {label: '网箱', basis: '20 m³ × 5.5 m²/m³ = 110 m² × 4.1–5.6 美元', value: '451–616'},
      {label: '石料', basis: '22 m³ 松方 × 20–26 美元', value: '440–572'},
      {label: '土工布', basis: '40 m² 墙面 × 2.5–3.0 美元', value: '100–120'},
      {label: '人工与机械', basis: '20 m³ × 15–18 美元', value: '300–360'},
    ],
    rowTotal: '合计',
    rowPerM3: '每 m³ 墙体',
    exampleNote:
      '算出来落在该区域 55–95 美元/m³ 的区间内——这是信任任何一份报价（包括我们的）之前该做的校验。如果合计低于区间下限，通常是漏了一项，或者某一项规格缩了水。同一堵墙换成 3.4mm 丝径与 275 g/m² 锌层，总价变成 1,520–2,210 美元，合 76–110 美元/m³：光丝径和锌层就晃了六成。',
    h2Metre: '每延米造价',
    metreLead: '预算通常按墙长每米来定，而不是按立方。一次乘法就能换过来：',
    metreFormula: '每米造价 = 墙高 × 底宽 × 每 m³ 造价',
    colHeight: '墙高',
    colBase: '底宽',
    colVolumePerM: '每米立方数',
    colPerMetre: `每米造价（按 ${REFERENCE_INSTALLED_LOW}–${REFERENCE_INSTALLED_HIGH} 美元/m³）`,
    colFace: `每 m² 墙面（按 ${REFERENCE_INSTALLED_LOW}）`,
    metreNote:
      '底宽按墙高的 0.55 倍取——1:6 墙面坡加趾部键槽，是 2–6m 挡墙的常见断面。实际断面以工程师的为准：墙后有超载、或地基偏软，断面要加宽，每米造价随之上升。',
    h3SquareMetres: '三个不同的「平米」',
    squareMetreItems: [
      {label: '网面平米', value: '4–11 美元', desc: '工厂卖的东西，也是石笼发票上唯一出现的数字。标准 2.7mm 在区间下沿，3.4mm 与 PVC 在上沿。'},
      {label: '墙面平米', value: '竣工 55–90 美元', desc: '承包商按 2m 高墙面结算的价，土建与景观估算里用的是这个。'},
      {label: '占地平米', value: '不是石笼单位', desc: '若报价按平面面积计，必须问清假定的断面与厚度——没有这两项，这个单位没有意义。'},
    ],
    h2Spec: '每改一项规格，加多少钱',
    specLead: '四个杠杆在推价格，而且是连乘、不是相加。以标准 2×1×1m 网箱为基准：',
    colSpec: '规格',
    colFactor: '倍率',
    colPerBox: '每箱美元',
    colPerM2: '每 m² 网面美元',
    specRows: {
      standard: '丝径 2.7mm，锌层 240 g/m²（标准）',
      zinc275: '锌层 275 g/m²',
      galfan: 'Galfan 锌铝 255 g/m²',
      wire30: '丝径 3.0mm，240 g/m²',
      pvc: 'PVC 涂塑（240 g/m² 底）',
      wire34: '丝径 3.4mm，240 g/m²',
      heavy: '3.4mm + 275 g/m² + PVC',
    },
    baseNote:
      '下表的起点是本款 2×1×1m 网箱的当前挂牌价。市面上常见的「同尺寸 68–115 美元」报价，描述的多是最后一行附近的重型配置，而不是标准配置。',
    specNote:
      '最后一行就是「2×1×1m 网箱 68–115 美元」这个说法的来源：同一个箱，换成粗丝、厚锌、PVC，再加非标扎丝。拿 45 美元的箱去比 115 美元的箱，比的通常不是同一个东西。',
  },

  vi: {
    h2Calc: 'Chi phí mỗi mét khối: cách tính',
    calcLead:
      'Báo giá rọ đá đến theo ba đơn vị — mỗi chiếc, mỗi m² lưới, mỗi m³ tường — và trộn chúng là nguyên nhân phổ biến nhất khiến dự toán lệch 30%. Việc quy đổi chỉ là số học:',
    calcFormula: 'chi phí/m³ = (m² lưới mỗi m³ × đơn giá lưới) + đá + vải địa kỹ thuật + nhân công + phí quản lý',
    colUnitType: 'Chủng loại',
    colMeshPerUnit: 'Lưới mỗi chiếc',
    colVolume: 'Thể tích mỗi chiếc',
    colMeshPerM3: 'Lưới mỗi m³',
    colBoxPerM3: 'Rọ mỗi m³ tại 7 USD/m²',
    unitNames: {
      box2x1x1: 'rọ 2×1×1 m',
      box1p5x1x1: 'rọ 1,5×1×1 m',
      box1x1x1: 'rọ 1×1×1 m',
      box2x1x0p5: 'rọ 2×1×0,5 m',
      mattress6x2x0p3: 'đệm 6×2×0,3 m',
    },
    calcNote:
      'Hai điều rút ra từ bảng này. Cùng một đơn giá lưới, chi phí rọ mỗi m³ chênh 52% giữa rọ 2×1×1 và đệm dày 0,3 m — hãy chọn loại dày nhất mà thiết kế cho phép. Điều thứ hai: đơn giá lưới tự nó không nói lên gì — hai báo giá lệch 30–60% thường chỉ là dây 2,7 mm so với 3,0–3,4 mm, hoặc kẽm 240 g/m² so với 60 g/m². Hãy yêu cầu phiếu thử khối lượng phủ trước khi so sánh.',
    exampleH3: 'Ví dụ tính: tường 20 m³ ở Đông Nam Á',
    colLine: 'Hạng mục',
    colBasis: 'Cách tính',
    colUsd: 'USD',
    exampleRows: [
      {label: 'Rọ đá', basis: '20 m³ × 5,5 m²/m³ = 110 m² × 4,1–5,6 USD', value: '451–616'},
      {label: 'Đá', basis: '22 m³ rời × 20–26 USD', value: '440–572'},
      {label: 'Vải địa kỹ thuật', basis: '40 m² mặt tường × 2,5–3,0 USD', value: '100–120'},
      {label: 'Nhân công và thiết bị', basis: '20 m³ × 15–18 USD', value: '300–360'},
    ],
    rowTotal: 'Tổng',
    rowPerM3: 'Mỗi m³ tường',
    exampleNote:
      'Kết quả nằm trong khoảng 55–95 USD/m³ của khu vực — đây là bước kiểm tra cần làm trước khi tin bất kỳ báo giá nào, kể cả của chúng tôi. Nếu tổng thấp hơn khoảng này, thường là thiếu một hạng mục hoặc một thông số đã bị cắt. Đổi sang dây 3,4 mm và kẽm 275 g/m², cùng bức tường đó thành 1.520–2.210 USD, tức 76–110 USD/m³: riêng dây và kẽm đã lệch 60%.',
    h2Metre: 'Chi phí mỗi mét dài',
    metreLead: 'Ngân sách thường đặt theo mét dài tường, không theo mét khối. Một phép nhân là đủ:',
    metreFormula: 'chi phí/m = chiều cao × chiều rộng đáy × chi phí/m³',
    colHeight: 'Chiều cao',
    colBase: 'Rộng đáy',
    colVolumePerM: 'm³ mỗi m',
    colPerMetre: `USD mỗi m (tại ${REFERENCE_INSTALLED_LOW}–${REFERENCE_INSTALLED_HIGH}/m³)`,
    colFace: `USD/m² mặt tại ${REFERENCE_INSTALLED_LOW}`,
    metreNote:
      'Chiều rộng đáy lấy bằng 0,55 × chiều cao — mái dốc 1:6 kèm chân khóa, mặt cắt thường gặp cho tường chắn 2–6 m trên nền bình thường. Mặt cắt của kỹ sư là chuẩn: tường chịu tải phụ hoặc nền yếu sẽ rộng hơn và đắt hơn mỗi mét.',
    h3SquareMetres: 'Ba loại “mét vuông” khác nhau',
    squareMetreItems: [
      {label: 'm² lưới', value: '4–11 USD', desc: 'Thứ nhà máy bán, và là con số duy nhất xuất hiện trên hóa đơn rọ đá. Loại 2,7 mm tiêu chuẩn ở đáy dải, 3,4 mm và PVC ở đỉnh.'},
      {label: 'm² mặt tường', value: '55–90 USD đã thi công', desc: 'Thứ nhà thầu tính cho tường cao 2 m — con số trong dự toán hạ tầng hoặc cảnh quan.'},
      {label: 'm² mặt bằng', value: 'không phải đơn vị rọ đá', desc: 'Nếu báo giá theo diện tích mặt bằng, phải hỏi rõ mặt cắt và chiều dày giả định. Thiếu hai thứ đó, đơn vị này vô nghĩa.'},
    ],
    h2Spec: 'Mỗi thay đổi thông số cộng thêm bao nhiêu',
    specLead: 'Bốn yếu tố đẩy giá, và chúng nhân lên chứ không cộng. Áp vào rọ 2×1×1 m tiêu chuẩn:',
    colSpec: 'Thông số',
    colFactor: 'Hệ số',
    colPerBox: 'USD mỗi chiếc',
    colPerM2: 'USD mỗi m² lưới',
    specRows: {
      standard: 'Dây 2,7 mm, kẽm 240 g/m² — tiêu chuẩn',
      zinc275: 'Kẽm 275 g/m²',
      galfan: 'Galfan Zn-5% Al, 255 g/m²',
      wire30: 'Dây 3,0 mm, 240 g/m²',
      pvc: 'Phủ PVC trên 240 g/m²',
      wire34: 'Dây 3,4 mm, 240 g/m²',
      heavy: 'Dây 3,4 mm + 275 g/m² + PVC',
    },
    baseNote:
      'Các số dưới đây tính từ giá niêm yết hiện tại của rọ 2×1×1 m. Phần lớn khoảng giá 68–115 USD cho cùng kích thước trên thị trường mô tả dòng cuối bảng, không phải cấu hình tiêu chuẩn.',
    specNote:
      'Dòng cuối là nguồn của khoảng 68–115 USD thường được gán cho “rọ 2×1×1 m”: cùng một chiếc, nhưng dây dày hơn, kẽm nặng hơn, phủ PVC và lacing phi tiêu chuẩn. Hai người mua so chiếc 45 USD với chiếc 115 USD thường không so cùng một thứ.',
  },

  th: {
    h2Calc: 'ต้นทุนต่อลูกบาศก์เมตร: วิธีคิด',
    calcLead:
      'ใบเสนอราคาเกเบียนมาในสามหน่วย — ต่อใบ ต่อตารางเมตรของตาข่าย และต่อลูกบาศก์เมตรของกำแพง การใช้ปนกันคือสาเหตุที่พบบ่อยที่สุดของงบประมาณที่คลาด 30% การแปลงหน่วยเป็นเพียงเลขคณิต:',
    calcFormula: 'ต้นทุน/m³ = (m² ตาข่ายต่อ m³ × ราคาตาข่าย) + หิน + ผ้าใบธรณี + ค่าแรง + ค่าบริหาร',
    colUnitType: 'ชนิด',
    colMeshPerUnit: 'ตาข่ายต่อใบ',
    colVolume: 'ปริมาตรต่อใบ',
    colMeshPerM3: 'ตาข่ายต่อ m³',
    colBoxPerM3: 'ค่ากล่องต่อ m³ ที่ 7 USD/m²',
    unitNames: {
      box2x1x1: 'กล่อง 2×1×1 m',
      box1p5x1x1: 'กล่อง 1.5×1×1 m',
      box1x1x1: 'กล่อง 1×1×1 m',
      box2x1x0p5: 'กล่อง 2×1×0.5 m',
      mattress6x2x0p3: 'เบาะ 6×2×0.3 m',
    },
    calcNote:
      'ตารางนี้บอกสองอย่าง ราคาตาข่ายเดียวกันทำให้ค่ากล่องต่อ m³ ต่างกันถึง 52% ระหว่างกล่อง 2×1×1 กับเบาะหนา 0.3 m — จึงควรเลือกรุ่นที่หนาที่สุดที่แบบอนุญาต อีกอย่างคือราคาตาข่ายอย่างเดียวไม่ได้บอกอะไร สองใบที่ต่างกัน 30–60% มักเป็นลวด 2.7 mm กับ 3.0–3.4 mm หรือสังกะสี 240 g/m² กับ 60 g/m² ต้องขอผลทดสอบน้ำหนักเคลือบก่อนเทียบราคา',
    exampleH3: 'ตัวอย่างคำนวณ: กำแพง 20 m³ ในเอเชียตะวันออกเฉียงใต้',
    colLine: 'รายการ',
    colBasis: 'วิธีคิด',
    colUsd: 'USD',
    exampleRows: [
      {label: 'กล่องเกเบียน', basis: '20 m³ × 5.5 m²/m³ = 110 m² × 4.1–5.6 USD', value: '451–616'},
      {label: 'หินถม', basis: '22 m³ ร่วน × 20–26 USD', value: '440–572'},
      {label: 'ผ้าใบธรณี', basis: '40 m² ของผนัง × 2.5–3.0 USD', value: '100–120'},
      {label: 'ค่าแรงและเครื่องจักร', basis: '20 m³ × 15–18 USD', value: '300–360'},
    ],
    rowTotal: 'รวม',
    rowPerM3: 'ต่อ m³ ของกำแพง',
    exampleNote:
      'ผลลัพธ์อยู่ในช่วง 55–95 USD/m³ ของภูมิภาค — นี่คือการตรวจสอบที่ต้องทำก่อนเชื่อใบเสนอราคาใด ๆ รวมถึงของเรา ถ้ายอดรวมต่ำกว่าช่วงนี้ มักแปลว่าขาดรายการใดรายการหนึ่ง หรือสเปคถูกตัดลง เปลี่ยนเป็นลวด 3.4 mm และสังกะสี 275 g/m² กำแพงเดียวกันจะอยู่ที่ 1,520–2,210 USD หรือ 76–110 USD/m³ — เพียงลวดกับสังกะสีก็ต่างกัน 60%',
    h2Metre: 'ต้นทุนต่อเมตรยาว',
    metreLead: 'งบประมาณมักตั้งเป็นต่อเมตรยาวของกำแพง ไม่ใช่ต่อลูกบาศก์เมตร คูณครั้งเดียวก็แปลงได้:',
    metreFormula: 'ต้นทุน/m = ความสูงกำแพง × ความกว้างฐาน × ต้นทุน/m³',
    colHeight: 'ความสูง',
    colBase: 'กว้างฐาน',
    colVolumePerM: 'm³ ต่อ m',
    colPerMetre: `USD ต่อ m (ที่ ${REFERENCE_INSTALLED_LOW}–${REFERENCE_INSTALLED_HIGH}/m³)`,
    colFace: `USD/m² ผนัง ที่ ${REFERENCE_INSTALLED_LOW}`,
    metreNote:
      'ความกว้างฐานใช้ 0.55 × ความสูง — ผิวลาด 1:6 พร้อมฐานล็อก ซึ่งเป็นหน้าตัดปกติของกำแพงกันดินสูง 2–6 m บนดินปกติ หน้าตัดของวิศวกรเป็นตัวกำหนด: กำแพงที่รับน้ำหนักเพิ่มหรืออยู่บนดินอ่อนจะกว้างและแพงขึ้นต่อเมตร',
    h3SquareMetres: '“ตารางเมตร” สามแบบที่ต่างกัน',
    squareMetreItems: [
      {label: 'm² ตาข่าย', value: '4–11 USD', desc: 'สิ่งที่โรงงานขาย และเป็นตัวเลขเดียวที่ปรากฏบนใบแจ้งหนี้เกเบียน ลวด 2.7 mm มาตรฐานอยู่ปลายล่าง ลวด 3.4 mm และ PVC อยู่ปลายบน'},
      {label: 'm² ผนัง', value: '55–90 USD เมื่อติดตั้ง', desc: 'สิ่งที่ผู้รับเหมาคิดสำหรับกำแพงสูง 2 m — ตัวเลขในประมาณการงานโยธาหรือภูมิทัศน์'},
      {label: 'm² พื้นที่ราบ', value: 'ไม่ใช่หน่วยของเกเบียน', desc: 'ถ้าใบเสนอราคาคิดตามพื้นที่ราบ ต้องถามหน้าตัดและความหนาที่ใช้ — ขาดสองอย่างนี้หน่วยนี้ไม่มีความหมาย'},
    ],
    h2Spec: 'เปลี่ยนสเปคแต่ละอย่างเพิ่มเท่าไร',
    specLead: 'มีสี่ปัจจัยที่ดันราคา และมันคูณกันไม่ใช่บวกกัน เทียบกับกล่อง 2×1×1 m มาตรฐาน:',
    colSpec: 'สเปค',
    colFactor: 'ตัวคูณ',
    colPerBox: 'USD ต่อใบ',
    colPerM2: 'USD ต่อ m² ตาข่าย',
    specRows: {
      standard: 'ลวด 2.7 mm สังกะสี 240 g/m² — มาตรฐาน',
      zinc275: 'สังกะสี 275 g/m²',
      galfan: 'Galfan Zn-5% Al 255 g/m²',
      wire30: 'ลวด 3.0 mm 240 g/m²',
      pvc: 'เคลือบ PVC บน 240 g/m²',
      wire34: 'ลวด 3.4 mm 240 g/m²',
      heavy: 'ลวด 3.4 mm + 275 g/m² + PVC',
    },
    baseNote:
      'ตัวเลขด้านล่างเริ่มจากราคาป้ายปัจจุบันของกล่อง 2×1×1 m ช่วงราคา 68–115 USD ที่เห็นทั่วไปสำหรับขนาดเดียวกัน สื่อถึงแถวสุดท้ายของตาราง ไม่ใช่สเปคมาตรฐาน',
    specNote:
      'แถวสุดท้ายคือที่มาของช่วง 68–115 USD ที่มักถูกเรียกเป็น “กล่อง 2×1×1 m” — กล่องเดียวกัน แต่ลวดหนาขึ้น สังกะสีหนาขึ้น เคลือบ PVC และลวดผูกนอกมาตรฐาน คนที่เอากล่อง 45 USD ไปเทียบกับ 115 USD มักไม่ได้เทียบของสิ่งเดียวกัน',
  },
};

function Table({
  head,
  rows,
  foot,
  align,
  hideMobile,
}: {
  head: string[];
  rows: (string | number)[][];
  foot?: (string | number)[][];
  /** 每列对齐方式，缺省为首列左、其余右 */
  align?: ('left' | 'right')[];
  /** 移动端隐藏的列（390px 下六列表格只能横向滚，次要列直接收起） */
  hideMobile?: number[];
}) {
  const alignOf = (i: number) => align?.[i] || (i === 0 ? 'left' : 'right');
  const cellOf = (i: number) => (hideMobile?.includes(i) ? 'hidden sm:table-cell' : '');
  return (
    <div className="overflow-x-auto -mx-1 px-1">
      <table className="w-full text-sm sm:min-w-[560px]">
        <thead>
          <tr className="border-b border-slate-200">
            {head.map((h, i) => (
              <th
                key={i}
                scope="col"
                className={`py-2 font-medium text-slate-500 ${alignOf(i) === 'left' ? 'text-left' : 'text-right'} ${cellOf(i)}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-b border-slate-50">
              {r.map((c, ci) => (
                <td
                  key={ci}
                  className={`py-2.5 ${alignOf(ci) === 'left' ? 'text-slate-600' : 'text-right tabular-nums text-slate-900'} ${cellOf(ci)}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
          {foot?.map((r, ri) => (
            <tr key={`f${ri}`} className="border-b border-slate-100 last:border-0 bg-slate-50/60">
              {r.map((c, ci) => (
                <td
                  key={ci}
                  className={`py-2.5 font-semibold text-slate-900 ${alignOf(ci) === 'left' ? 'text-left' : 'text-right tabular-nums'} ${cellOf(ci)}`}
                >
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function H2({children}: {children: React.ReactNode}) {
  return <h2 className="text-2xl sm:text-[26px] font-bold text-slate-900 mt-12 mb-3 first:mt-0">{children}</h2>;
}

export default function GabionCostAppendix({
  locale,
  basePriceUsd,
}: {
  locale: string;
  /** 标准 2×1×1m 网箱的当前挂牌价，由调用方从产品接口取；取不到时退 45 */
  basePriceUsd?: number;
}) {
  const copy = COPY[locale] || COPY.en;
  const boxMesh = 11;
  const base = basePriceUsd && basePriceUsd > 0 ? basePriceUsd : 45;

  return (
    <div>
      {/* ── 1. 每立方米 ── */}
      <H2>{copy.h2Calc}</H2>
      <p className="text-slate-700 leading-relaxed">{copy.calcLead}</p>
      <p className="my-5 rounded-xl bg-slate-900 text-slate-100 px-4 py-3.5 text-sm font-mono leading-relaxed overflow-x-auto">
        {copy.calcFormula}
      </p>
      <Table
        head={[
          copy.colUnitType,
          copy.colMeshPerUnit,
          copy.colVolume,
          copy.colMeshPerM3,
          copy.colBoxPerM3,
        ]}
        rows={MESH_PER_M3.map((r) => {
          const perM3 = r.mesh / r.volume;
          return [
            copy.unitNames[r.key],
            `${fmt(r.mesh, 1)} m²`,
            `${fmt(r.volume, 1)} m³`,
            `${fmt(perM3, 1)} m²`,
            `$${fmt(perM3 * REFERENCE_MESH_RATE, 0)}`,
          ];
        })}
      />
      <p className="text-slate-600 leading-relaxed mt-4">{copy.calcNote}</p>

      <h3 className="text-lg font-semibold text-slate-900 mt-8 mb-3">{copy.exampleH3}</h3>
      <Table
        head={[copy.colLine, copy.colBasis, copy.colUsd]}
        align={['left', 'left', 'right']}
        rows={copy.exampleRows.map((r) => [r.label, r.basis, r.value])}
        foot={[
          [copy.rowTotal, '—', '1,291–1,668'],
          [copy.rowPerM3, '÷ 20 m³', '65–83'],
        ]}
      />
      <p className="text-slate-600 leading-relaxed mt-4">{copy.exampleNote}</p>

      {/* ── 2. 每延米 ── */}
      <H2>{copy.h2Metre}</H2>
      <p className="text-slate-700 leading-relaxed">{copy.metreLead}</p>
      <p className="my-5 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-sm font-mono text-slate-800 leading-relaxed overflow-x-auto">
        {copy.metreFormula}
      </p>
      <Table
        head={[copy.colHeight, copy.colBase, copy.colVolumePerM, copy.colPerMetre, copy.colFace]}
        hideMobile={[4]}
        rows={PER_METRE_ROWS.map((r) => {
          const vol = r.height * r.base;
          const atLow = vol * REFERENCE_INSTALLED_LOW;
          const atHigh = vol * REFERENCE_INSTALLED_HIGH;
          return [
            `${r.height} m`,
            `${r.base} m`,
            fmt(vol, 2),
            `$${fmt(atLow, 0)}–${fmt(atHigh, 0)}`,
            `$${fmt(atLow / r.height, 0)}`,
          ];
        })}
      />
      <p className="text-slate-600 leading-relaxed mt-4">{copy.metreNote}</p>

      <h3 className="text-lg font-semibold text-slate-900 mt-8 mb-3">{copy.h3SquareMetres}</h3>
      <ul className="space-y-3">
        {copy.squareMetreItems.map((it) => (
          <li key={it.label} className="rounded-xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-semibold text-slate-900 text-sm">{it.label}</span>
              <span className="text-sm font-medium text-blue-700 tabular-nums">{it.value}</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mt-1.5">{it.desc}</p>
          </li>
        ))}
      </ul>

      {/* ── 3. 规格倍率 ── */}
      <H2>{copy.h2Spec}</H2>
      <p className="text-slate-700 leading-relaxed">{copy.specLead}</p>
      <p className="text-xs text-slate-500 leading-relaxed mt-2">{copy.baseNote}</p>
      <div className="mt-4">
        <Table
          head={[copy.colSpec, copy.colFactor, copy.colPerBox, copy.colPerM2]}
          rows={SPEC_ROWS.map((r) => [
            copy.specRows[r.key],
            `${r.factor.toFixed(2)}×`,
            `$${fmt(base * r.factor, 0)}`,
            `$${fmt((base * r.factor) / boxMesh, 2)}`,
          ])}
        />
      </div>
      <p className="text-slate-600 leading-relaxed mt-4">{copy.specNote}</p>
    </div>
  );
}
