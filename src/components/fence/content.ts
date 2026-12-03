/**
 * 护栏网（fence）Google Ads 落地页的全部文案。
 *
 * 为什么单独一张表、而不是复用 pillars.ts 的 PILLARS.fence：
 * 品类页讲的是「这个品类有什么」，落地页讲的是「为什么现在找这家报价」。
 * 两套文案的读者意图不同，混用会让落地页读起来像一份产品目录。
 *
 * 语种：en / zh / vi / th。广告主投英语全球，其余三语是站内一致性要求
 * （路由会为四语都生成页面，缺译文就会出现英文混排）。
 *
 * 口径约束（与全站一致，改文案时别突破）：
 * - 公司成立 2014-08-15 → 12+ 年，不写 15+ 年司龄
 * - 30+ 国家、10,000 m² 厂房、5,000 吨/年产能
 * - 「15+ 年」只能指镀锌涂层寿命，不是公司历史
 * - 不写员工数、不写客户评价、不写注册资本
 * - 价格与 MOQ 必须落在首屏与 meta description 的前半段
 */

export interface FenceStat {
  value: string;
  label: string;
}

export interface FenceApplication {
  title: string;
  desc: string;
}

export interface FenceWhyItem {
  title: string;
  desc: string;
}

export interface FenceFaqItem {
  q: string;
  a: string;
}

export interface FenceCopy {
  /** 首屏眉标 */
  badge: string;
  h1: string;
  sub: string;
  /** 首屏价格/起订/交期条 */
  priceLine: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trust: string[];
  /** 首屏图片上的浮动参数卡 */
  heroStats: FenceStat[];
  heroAlt: string;
  /** 首屏下方的实力条 */
  proofTitle: string;
  proofStats: FenceStat[];
  /** 价值主张 */
  whyTitle: string;
  whySub: string;
  why: FenceWhyItem[];
  /** 规格表 */
  specTitle: string;
  specSub: string;
  specRows: [string, string][];
  optionsTitle: string;
  options: string[];
  specNote: string;
  /** 应用场景 */
  appTitle: string;
  appSub: string;
  applications: FenceApplication[];
  /** 产品矩阵 */
  productsTitle: string;
  productsSub: string;
  productsCta: string;
  /** FAQ */
  faqTitle: string;
  faq: FenceFaqItem[];
  /** 底部 CTA */
  finalTitle: string;
  finalSub: string;
  finalPoints: string[];
  /** 移动端吸底条 */
  stickyQuote: string;
  stickyChat: string;
  /** 表单区 */
  formTitle: string;
  formSub: string;
  /** WhatsApp 预填文案 */
  waText: string;
  /** 面包屑与结构化数据用 */
  breadcrumb: string;
}

export const fenceCopy: Record<string, FenceCopy> = {
  en: {
    badge: 'Direct factory · shipping to 30+ countries since 2014',
    h1: '358 Anti-Climb Fence for Airports, Substations and Prisons',
    sub: 'A 76.2 × 12.7 mm aperture with 4.0 mm wire welded at every intersection. Hand bolt croppers will not cut it, a climbing boot finds no toehold. Hot-dip galvanized 240 g/m² to EN 10244-2.',
    priceLine: 'From $26/m² FOB Tianjin · MOQ 100 m² (50 m² trial available) · 20 days from deposit',
    ctaPrimary: 'Get a Quote in 24 Hours',
    ctaSecondary: 'See Full Specifications',
    trust: ['ISO 9001:2015', 'EN 10244-2', 'BS 1722-14', 'SGS Tested'],
    heroStats: [
      { value: '76.2 × 12.7', label: 'mm aperture' },
      { value: '4.0 mm', label: 'wire, every weld' },
      { value: '240 g/m²', label: 'zinc coating' },
    ],
    heroAlt:
      'Installed 358 anti-climb fence in RAL 6005 green on an electrical substation perimeter, panels bolted to square hollow section posts',
    proofTitle: 'The same factory makes the wire, the panel and the coating',
    proofStats: [
      { value: '12+', label: 'years manufacturing' },
      { value: '10,000 m²', label: 'factory floor' },
      { value: '5,000 t', label: 'annual capacity' },
      { value: '30+', label: 'countries shipped' },
    ],
    whyTitle: 'Why a 358 panel, and why from us',
    whySub:
      'Chain link is cheap until someone arrives with a bolt cutter. This page is about the panel that ends that conversation — and the factory that can repeat it to the same tolerance on every container.',
    why: [
      {
        title: 'Welded, not woven',
        desc: 'Every intersection is welded, so the mesh behaves as one rigid sheet. A 4.0 mm wire at 76.2 × 12.7 mm cannot be parted with hand bolt croppers, and the aperture is too small for a boot toe or a finger hold.',
      },
      {
        title: 'One factory, one tolerance',
        desc: 'Wire drawing, welding, galvanizing and powder coating run under one roof. Panels, posts and clamp bars come off the same jig, so a 2.5 m bay closes without site modification or packing plates.',
      },
      {
        title: 'Fixings that stay fixed',
        desc: '40 × 5 mm clamp bars and M8 security bolts ship with every panel. No site-fabricated brackets, no gaps at the post line, no loose panel a pry bar can lift.',
      },
      {
        title: 'Drawings before you pay',
        desc: 'Send a boundary plan, or a photo with a tape measure across the post spacing. We return a panel layout, post schedule and gate list in CAD within 48 hours, free of charge.',
      },
    ],
    specTitle: '358 anti-climb fence specification',
    specSub:
      'Standard production range. Anything outside it — panel width, post section, coating system — is quoted as a custom run, not refused.',
    specRows: [
      ['Mesh type', 'Welded mesh panel, 358 profile'],
      ['Aperture', '76.2 × 12.7 mm (3 in × 0.5 in)'],
      ['Wire diameter', '4.0 mm, welded at every intersection'],
      ['Panel height', '2.0 / 2.4 / 3.0 m'],
      ['Panel width', '2.5 m standard'],
      ['Post section', '60 × 60 × 2.5 mm SHS; 80 × 80 × 3.0 mm for 3.0 m panels'],
      ['Post spacing', '2.5 m centres'],
      ['Fasteners', '40 × 5 mm clamp bar with M8 security bolts'],
      ['Coating', 'Galvanized 40–60 g/m² + polyester powder 60–80 µm; HDG 240 g/m² to EN 10244-2 for coastal'],
      ['Colours', 'RAL 6005, 7016, 9005, 7035 — other RAL on request'],
      ['Weight', 'About 9.3 kg/m²'],
      ['Standards', 'BS 1722-14, EN 10244-2, EN 13438'],
    ],
    optionsTitle: 'Frequently specified with the panel',
    options: [
      'Y-post top carrying three runs of barbed wire, total height 3.0–4.2 m',
      'Single and double leaf gates in the same mesh and coating',
      'Razor wire brackets for depot and border applications',
      'Privacy slats or perforated steel infill where sightlines matter',
      'Concrete footings or base plates for hardstanding',
    ],
    specNote:
      'Every panel is packed on timber pallets with posts bundled separately and fixings cartoned — one set per shipping mark, so a container can be unloaded by bay number.',
    appTitle: 'Where this panel is specified',
    appSub:
      'Six perimeter types where a cut-through is not an inconvenience but a security incident.',
    applications: [
      {
        title: 'Electrical substations',
        desc: 'Full visibility for inspection rounds, with a mesh that a bolt cutter cannot open. Utilities specify 358 where a chain-link breach would be catastrophic.',
      },
      {
        title: 'Data centres',
        desc: 'Cooling plant and generator yards need airflow and a barrier that cannot be cut quietly. Panels bolt through the post, not clip on.',
      },
      {
        title: 'Prisons and detention',
        desc: 'No toehold, no handhold, no climb. Through-bolted clamp bars leave nothing to lever against.',
      },
      {
        title: 'Airports and border posts',
        desc: 'Y-post tops carry three runs of barbed wire at 3.0–4.2 m total height on airside and landside perimeters.',
      },
      {
        title: 'Fuel depots and chemical plants',
        desc: 'Stand-off perimeter with anti-climb panels, vehicle gates in matching section and a coating system rated for the local atmosphere.',
      },
      {
        title: 'Water treatment works',
        desc: 'Reservoir and pump-station compounds where intruders arrive with bolt croppers rather than ladders.',
      },
    ],
    productsTitle: 'The rest of the perimeter, from the same factory',
    productsSub:
      'Same factory, same tolerances: 868 double-wire, barbed-top security panels, sports chain-link and temporary site fencing — quoted in one shipment.',
    productsCta: 'View product',
    faqTitle: 'Questions buyers ask before the first order',
    faq: [
      {
        q: 'What is the minimum order quantity?',
        a: '100 m² per specification — about seventeen 2.4 × 2.5 m panels, 6 m² each. A 50 m² trial batch can be arranged with a small-batch surcharge.',
      },
      {
        q: 'Can the panels be cut on site?',
        a: 'Only with an angle grinder or a hydraulic cutter. A 4.0 mm wire welded at every intersection defeats hand bolt croppers — that is the reason this panel is specified instead of chain link.',
      },
      {
        q: 'Which post section do I need for a 3 m panel?',
        a: '80 × 80 × 3.0 mm. The 60 × 60 × 2.5 mm section is rated up to 2.4 m on normal ground; go heavier for exposed sites or where wind load is calculated to a local code.',
      },
      {
        q: 'Do you supply matching gates?',
        a: 'Yes. Single and double leaf gates in the same 358 mesh and coating, with hinges, drop bolt, closers and a lock box, quoted as one line with the fence.',
      },
      {
        q: 'What is the lead time and how is it packed?',
        a: '20 days from deposit for standard heights and colours. Panels are stacked on timber pallets, posts bundled separately and fixings cartoned — one set per shipping mark.',
      },
      {
        q: 'Which coating should I choose for a coastal site?',
        a: 'Hot-dip galvanized 240 g/m² to EN 10244-2, with polyester powder on top if colour matters. Standard galvanized plus powder (40–60 g/m²) is for inland and indoor-adjacent sites.',
      },
      {
        q: 'Can you match a fence that is already on site?',
        a: 'Yes. Send photos plus a tape measurement of post spacing, mesh aperture and wire diameter. We reproduce the section with the same coating colour, so the new run reads as one fence.',
      },
    ],
    finalTitle: 'Send the boundary drawing. Get a priced panel schedule.',
    finalSub:
      'One email with the perimeter length, height and gate positions is enough to come back with a panel count, post schedule and a FOB or CIF price — usually the same working day, always within 24 hours.',
    finalPoints: [
      'Panel layout and post schedule in CAD, free',
      'FOB Tianjin or CIF to your port',
      'Sample panel available before the full order',
    ],
    stickyQuote: 'Get Quote',
    stickyChat: 'WhatsApp',
    formTitle: 'Get a Quote Within 24 Hours',
    formSub: 'FOB/CIF · Free panel layout and post schedule',
    waText: 'Hello, I would like a quotation for 358 anti-climb fence panels.',
    breadcrumb: 'Anti-Climb Fence',
  },

  zh: {
    badge: '工厂直供 · 2014 年起出口 30+ 国家',
    h1: '358 防攀爬护栏网 — 机场、变电站、监狱周界',
    sub: '网孔 76.2 × 12.7 mm，丝径 4.0 mm，每个交叉点满焊。手持断线钳剪不断，攀爬靴踩不住。热镀锌 240 g/m²，符合 EN 10244-2。',
    priceLine: '$26/m² 起（FOB 天津）· 100 m² 起订（可 50 m² 试单）· 定金后 20 天交货',
    ctaPrimary: '24 小时内获取报价',
    ctaSecondary: '查看完整规格',
    trust: ['ISO 9001:2015', 'EN 10244-2', 'BS 1722-14', 'SGS 检测'],
    heroStats: [
      { value: '76.2 × 12.7', label: 'mm 网孔' },
      { value: '4.0 mm', label: '丝径，点焊满焊' },
      { value: '240 g/m²', label: '镀锌层' },
    ],
    heroAlt: '变电站周界的 358 防攀爬护栏网实景，RAL 6005 墨绿色，网片用螺栓固定在方管立柱上',
    proofTitle: '拉丝、焊网、镀锌、喷涂，都在同一个厂里完成',
    proofStats: [
      { value: '12+', label: '年制造经验' },
      { value: '10,000 m²', label: '厂房面积' },
      { value: '5,000 吨', label: '年产能' },
      { value: '30+', label: '出口国家' },
    ],
    whyTitle: '为什么选 358 网片，为什么从我们这里订',
    whySub:
      '护栏网便宜，直到有人拎着断线钳过来。这一页讲的是能终结那次对话的网片，以及能把同一套公差重复到每一个货柜的工厂。',
    why: [
      {
        title: '焊接，不是编织',
        desc: '每个交叉点都焊死，整片网是一个刚性整体。4.0 mm 丝径、76.2 × 12.7 mm 网孔，手持断线钳张不开；网孔小到靴尖踩不进、手指扣不住。',
      },
      {
        title: '一个厂，一套公差',
        desc: '拉丝、焊接、镀锌、喷涂全在同一屋檐下。网片、立柱、压条出自同一套工装，2.5 m 一跨到现场直接合拢，不用改孔、不用加垫板。',
      },
      {
        title: '五金件不会松',
        desc: '每片网配 40 × 5 mm 压条与 M8 防拆螺栓。没有现场现做的支架，立柱线上没有缝，撬棍也无处下手。',
      },
      {
        title: '先出图，再付钱',
        desc: '给一张周界平面图，或者一张带卷尺读数的现场照片。48 小时内回一套 CAD 网片排布、立柱清单和大门规格，不收费。',
      },
    ],
    specTitle: '358 防攀爬护栏网规格',
    specSub: '以下是标准生产范围。超出范围的网片宽度、立柱截面、涂层体系，按定制单报价，不拒单。',
    specRows: [
      ['网片类型', '焊接网片，358 型'],
      ['网孔', '76.2 × 12.7 mm（3 英寸 × 0.5 英寸）'],
      ['丝径', '4.0 mm，每个交叉点焊接'],
      ['网片高度', '2.0 / 2.4 / 3.0 m'],
      ['网片宽度', '2.5 m（标准）'],
      ['立柱', '60 × 60 × 2.5 mm 方管；3.0 m 网片用 80 × 80 × 3.0 mm'],
      ['立柱间距', '2.5 m'],
      ['紧固件', '40 × 5 mm 压条 + M8 防拆螺栓'],
      ['涂层', '镀锌 40–60 g/m² + 聚酯喷粉 60–80 µm；沿海用热镀锌 240 g/m²（EN 10244-2）'],
      ['颜色', 'RAL 6005、7016、9005、7035，其他色号可定'],
      ['重量', '约 9.3 kg/m²'],
      ['执行标准', 'BS 1722-14、EN 10244-2、EN 13438'],
    ],
    optionsTitle: '常与网片一起下单的配置',
    options: [
      'Y 型柱顶加三道刺绳，总高 3.0–4.2 m',
      '同网同色单开、双开大门',
      '油库与边境项目用刀片刺绳支架',
      '需要遮挡视线时加隐私板或冲孔钢板',
      '硬地面用预埋件或底板法兰',
    ],
    specNote:
      '每片网打木托，立柱单独捆扎，五金件装箱——每个唛头一整套，货柜可以按跨号直接卸货。',
    appTitle: '这些周界在用这片网',
    appSub: '六类周界，一旦被剪开就不是「不方便」，而是安全事故。',
    applications: [
      {
        title: '变电站',
        desc: '巡检要看得进去，断线钳要剪不进来。电力行业在链网被破坏后果严重的位置，直接指定 358。',
      },
      {
        title: '数据中心',
        desc: '冷却塔与发电机区既要通风，又不能被人悄悄剪开。网片穿过立柱螺栓固定，不是卡扣挂上去的。',
      },
      {
        title: '监狱与看守所',
        desc: '没有靴尖可踩的网孔，没有手指可扣的边。压条穿螺栓固定，撬棍找不到着力点。',
      },
      {
        title: '机场与边境口岸',
        desc: 'Y 型柱顶挂三道刺绳，总高 3.0–4.2 m，用于空侧与陆侧周界。',
      },
      {
        title: '油库与化工厂',
        desc: '防攀爬网片做外围周界，车辆大门同截面同颜色，涂层体系按当地大气腐蚀等级选。',
      },
      {
        title: '水厂与泵站',
        desc: '水库、泵站围区——来的人带的是断线钳，不是梯子。',
      },
    ],
    productsTitle: '同一条周界上的其他产品，同一家工厂',
    productsSub: '同一条产线、同一套公差：868 双丝、刺绳顶防攀爬网、球场勾花与工地临时围挡，一张订单一起报。',
    productsCta: '查看产品',
    faqTitle: '下单前买家最常问的几件事',
    faq: [
      {
        q: '起订量是多少？',
        a: '每个规格 100 m² 起，约合 17 片 2.4 m × 2.5 m 网片（单片 6 m²）。50 m² 试单可以安排，收少量开机费。',
      },
      {
        q: '网片能在现场切割吗？',
        a: '只能用角磨机或液压剪。4.0 mm 丝满焊的网片，手持断线钳剪不动——这正是它替代链网的原因。',
      },
      {
        q: '3 m 高的网片配哪种立柱？',
        a: '80 × 80 × 3.0 mm 方管。60 × 60 × 2.5 mm 在常规地面适用到 2.4 m；风口位置或按当地规范算风载时，要加粗。',
      },
      {
        q: '大门一起供吗？',
        a: '供。同 358 网片、同涂层颜色的单开与双开门，配铰链、地插销、闭门器和锁盒，与围栏列在同一张报价单上。',
      },
      {
        q: '交期多久，怎么包装？',
        a: '标准高度与颜色，定金后 20 天。网片打木托，立柱单独捆扎，五金件装箱，每个唛头一整套。',
      },
      {
        q: '沿海项目选哪种涂层？',
        a: '热镀锌 240 g/m²（EN 10244-2），需要颜色时再叠加聚酯喷粉。普通镀锌加喷粉（40–60 g/m²）适用于内陆和靠近室内环境的周界。',
      },
      {
        q: '能按现场已有的围栏配吗？',
        a: '能。提供照片，加上立柱间距、网孔、丝径的卷尺读数，我们按同规格、同涂层颜色复刻，新旧两段看起来是一道围栏。',
      },
    ],
    finalTitle: '把周界图发过来，回你一份带价格的网片排布',
    finalSub:
      '一封邮件，写清周界长度、高度和大门位置就够了。我们回网片数量、立柱清单和 FOB 或 CIF 价格——通常当天，最晚 24 小时。',
    finalPoints: ['免费出 CAD 网片排布与立柱清单', 'FOB 天津或 CIF 到港', '整单前可先寄样片'],
    stickyQuote: '获取报价',
    stickyChat: 'WhatsApp',
    formTitle: '24 小时内获取报价',
    formSub: 'FOB/CIF · 免费网片排布与立柱清单',
    waText: '你好，我想咨询 358 防攀爬护栏网的报价。',
    breadcrumb: '防攀爬护栏网',
  },

  vi: {
    badge: 'Sản xuất trực tiếp · xuất khẩu 30+ quốc gia từ 2014',
    h1: 'Hàng rào chống leo 358 cho sân bay, trạm biến áp và nhà tù',
    sub: 'Ô lưới 76.2 × 12.7 mm, dây 4.0 mm hàn tại mọi điểm giao. Kìm cắt tay không cắt được, ủng leo không có chỗ đặt mũi. Mạ kẽm nhúng nóng 240 g/m² theo EN 10244-2.',
    priceLine: 'Từ $26/m² FOB Thiên Tân · MOQ 100 m² (có thể đơn thử 50 m²) · 20 ngày sau khi nhận cọc',
    ctaPrimary: 'Nhận báo giá trong 24 giờ',
    ctaSecondary: 'Xem thông số đầy đủ',
    trust: ['ISO 9001:2015', 'EN 10244-2', 'BS 1722-14', 'SGS Tested'],
    heroStats: [
      { value: '76.2 × 12.7', label: 'mm ô lưới' },
      { value: '4.0 mm', label: 'dây, hàn mọi điểm' },
      { value: '240 g/m²', label: 'lớp mạ kẽm' },
    ],
    heroAlt:
      'Hàng rào chống leo 358 màu xanh RAL 6005 đã lắp đặt tại vành đai trạm biến áp, tấm lưới bắt vít vào cột thép hộp',
    proofTitle: 'Cùng một nhà máy làm dây, làm tấm lưới và làm lớp phủ',
    proofStats: [
      { value: '12+', label: 'năm sản xuất' },
      { value: '10.000 m²', label: 'diện tích nhà xưởng' },
      { value: '5.000 tấn', label: 'công suất năm' },
      { value: '30+', label: 'quốc gia đã giao' },
    ],
    whyTitle: 'Vì sao chọn tấm 358, và vì sao chọn chúng tôi',
    whySub:
      'Lưới mắt cáo rẻ — cho đến khi có người đến với kìm cắt. Trang này nói về tấm lưới kết thúc câu chuyện đó, và về nhà máy lặp lại đúng dung sai ấy trên từng container.',
    why: [
      {
        title: 'Hàn, không phải đan',
        desc: 'Mọi điểm giao đều được hàn nên cả tấm là một khối cứng. Dây 4.0 mm với ô 76.2 × 12.7 mm không thể tách bằng kìm cắt tay, và ô lưới quá nhỏ để đặt mũi ủng hay bám tay.',
      },
      {
        title: 'Một nhà máy, một dung sai',
        desc: 'Kéo dây, hàn, mạ kẽm và sơn tĩnh điện đều trong cùng một xưởng. Tấm lưới, cột và thanh kẹp ra từ cùng một đồ gá, nên nhịp 2,5 m khép lại tại công trường mà không phải khoan thêm.',
      },
      {
        title: 'Phụ kiện không bị lỏng',
        desc: 'Mỗi tấm đi kèm thanh kẹp 40 × 5 mm và bu lông chống tháo M8. Không có giá đỡ chế tại công trường, không có khe hở dọc hàng cột.',
      },
      {
        title: 'Có bản vẽ trước khi trả tiền',
        desc: 'Gửi mặt bằng vành đai, hoặc ảnh chụp kèm số đo khoảng cách cột. Trong 48 giờ chúng tôi gửi bản vẽ CAD bố trí tấm, danh mục cột và cổng — miễn phí.',
      },
    ],
    specTitle: 'Thông số hàng rào chống leo 358',
    specSub:
      'Dưới đây là dải sản xuất tiêu chuẩn. Ngoài dải này — chiều rộng tấm, tiết diện cột, hệ phủ — vẫn nhận báo giá đơn tùy chỉnh.',
    specRows: [
      ['Loại lưới', 'Tấm lưới hàn, profile 358'],
      ['Ô lưới', '76.2 × 12.7 mm (3 in × 0.5 in)'],
      ['Đường kính dây', '4.0 mm, hàn tại mọi điểm giao'],
      ['Chiều cao tấm', '2,0 / 2,4 / 3,0 m'],
      ['Chiều rộng tấm', '2,5 m tiêu chuẩn'],
      ['Cột', 'Thép hộp 60 × 60 × 2,5 mm; 80 × 80 × 3,0 mm cho tấm 3,0 m'],
      ['Khoảng cách cột', '2,5 m'],
      ['Phụ kiện', 'Thanh kẹp 40 × 5 mm + bu lông chống tháo M8'],
      ['Lớp phủ', 'Mạ kẽm 40–60 g/m² + sơn tĩnh điện polyester 60–80 µm; nhúng nóng 240 g/m² (EN 10244-2) cho vùng biển'],
      ['Màu', 'RAL 6005, 7016, 9005, 7035 — màu khác theo yêu cầu'],
      ['Khối lượng', 'Khoảng 9,3 kg/m²'],
      ['Tiêu chuẩn', 'BS 1722-14, EN 10244-2, EN 13438'],
    ],
    optionsTitle: 'Thường đặt kèm tấm lưới',
    options: [
      'Cột chữ Y mang ba đường dây gai, tổng cao 3,0–4,2 m',
      'Cổng một cánh và hai cánh cùng lưới, cùng màu phủ',
      'Giá đỡ dây dao cạo cho kho xăng dầu và biên giới',
      'Tấm che tầm nhìn hoặc tôn đục lỗ khi cần che khuất',
      'Móng bê tông hoặc bản đế cho nền cứng',
    ],
    specNote:
      'Mỗi tấm xếp trên pallet gỗ, cột bó riêng, phụ kiện đóng thùng — trọn một bộ theo từng shipping mark, container có thể dỡ theo số nhịp.',
    appTitle: 'Những vành đai đang dùng tấm lưới này',
    appSub: 'Sáu loại vành đai mà một vết cắt không phải là bất tiện, mà là sự cố an ninh.',
    applications: [
      {
        title: 'Trạm biến áp',
        desc: 'Nhìn xuyên suốt để tuần tra, nhưng kìm cắt không mở được. Ngành điện chỉ định 358 ở nơi một vết cắt lưới B40 là thảm họa.',
      },
      {
        title: 'Trung tâm dữ liệu',
        desc: 'Khu tháp giải nhiệt và máy phát cần thông gió, đồng thời không thể bị cắt lén. Tấm bắt xuyên qua cột bằng bu lông, không phải móc kẹp.',
      },
      {
        title: 'Nhà tù và trại giam',
        desc: 'Không có chỗ đặt mũi ủng, không có chỗ bám tay. Thanh kẹp xuyên bu lông, không có điểm tựa cho xà beng.',
      },
      {
        title: 'Sân bay và cửa khẩu',
        desc: 'Đỉnh cột chữ Y mang ba đường dây gai, tổng cao 3,0–4,2 m cho vành đai phía bay và phía đất liền.',
      },
      {
        title: 'Kho xăng dầu và nhà máy hóa chất',
        desc: 'Vành đai chống leo, cổng xe cùng tiết diện và cùng màu, hệ phủ chọn theo mức ăn mòn khí quyển tại chỗ.',
      },
      {
        title: 'Nhà máy nước và trạm bơm',
        desc: 'Khu hồ chứa và trạm bơm — người đến mang kìm cắt, không mang thang.',
      },
    ],
    productsTitle: 'Phần còn lại của vành đai, cùng một nhà máy',
    productsSub:
      'Cùng nhà máy, cùng bộ dung sai: lưới đôi 868, tấm chống leo có gai, lưới thể thao và hàng rào tạm — báo giá chung một lô.',
    productsCta: 'Xem sản phẩm',
    faqTitle: 'Những câu người mua hỏi trước đơn đầu tiên',
    faq: [
      {
        q: 'Số lượng đặt tối thiểu là bao nhiêu?',
        a: '100 m² mỗi quy cách, tương đương mười bảy tấm 2,4 m × 2,5 m (6 m² mỗi tấm). Có thể xếp đơn thử 50 m² với phụ phí lô nhỏ.',
      },
      {
        q: 'Tấm lưới có cắt được tại công trường không?',
        a: 'Chỉ bằng máy mài góc hoặc kìm thủy lực. Dây 4.0 mm hàn mọi điểm giao thì kìm cắt tay không làm gì được — đó là lý do tấm này được chỉ định thay lưới B40.',
      },
      {
        q: 'Tấm 3 m dùng cột tiết diện nào?',
        a: '80 × 80 × 3,0 mm. Tiết diện 60 × 60 × 2,5 mm dùng đến 2,4 m trên nền thường; nơi lộ gió hoặc tính tải gió theo quy chuẩn địa phương thì phải tăng.',
      },
      {
        q: 'Có cung cấp cổng cùng bộ không?',
        a: 'Có. Cổng một cánh và hai cánh cùng lưới 358, cùng màu phủ, kèm bản lề, chốt đất, tay đóng và hộp khóa — báo giá chung một dòng với hàng rào.',
      },
      {
        q: 'Thời gian giao hàng và cách đóng gói?',
        a: '20 ngày kể từ khi nhận cọc với chiều cao và màu tiêu chuẩn. Tấm xếp pallet gỗ, cột bó riêng, phụ kiện đóng thùng.',
      },
      {
        q: 'Vùng biển nên chọn lớp phủ nào?',
        a: 'Mạ kẽm nhúng nóng 240 g/m² theo EN 10244-2, thêm sơn tĩnh điện polyester nếu cần màu. Mạ kẽm thường + sơn (40–60 g/m²) dành cho nội địa.',
      },
      {
        q: 'Có làm khớp với hàng rào đang có tại công trình không?',
        a: 'Có. Gửi ảnh kèm số đo khoảng cách cột, ô lưới và đường kính dây; chúng tôi làm đúng quy cách và màu phủ để đoạn mới liền một hàng rào.',
      },
    ],
    finalTitle: 'Gửi bản vẽ vành đai, nhận bảng tấm lưới có giá',
    finalSub:
      'Một email ghi chiều dài vành đai, chiều cao và vị trí cổng là đủ. Chúng tôi trả số tấm, danh mục cột và giá FOB hoặc CIF — thường trong ngày, muộn nhất 24 giờ.',
    finalPoints: [
      'Miễn phí bản vẽ CAD bố trí tấm và danh mục cột',
      'FOB Thiên Tân hoặc CIF cảng đến',
      'Có thể gửi tấm mẫu trước khi đặt cả đơn',
    ],
    stickyQuote: 'Báo giá',
    stickyChat: 'WhatsApp',
    formTitle: 'Nhận báo giá trong 24 giờ',
    formSub: 'FOB/CIF · Miễn phí bố trí tấm và danh mục cột',
    waText: 'Xin chào, tôi muốn báo giá hàng rào chống leo 358.',
    breadcrumb: 'Hàng rào chống leo',
  },

  th: {
    badge: 'ผลิตจากโรงงาน · ส่งออก 30+ ประเทศตั้งแต่ปี 2014',
    h1: 'รั้วกันปีน 358 สำหรับสนามบิน สถานีไฟฟ้า และเรือนจำ',
    sub: 'ตาข่าย 76.2 × 12.7 มม. ลวด 4.0 มม. เชื่อมทุกจุดตัด กรรไกรตัดลวดมือเปล่าตัดไม่ขาด รองเท้าปีนไม่มีที่วางปลายเท้า ชุบกัลวาไนซ์ร้อน 240 g/m² ตาม EN 10244-2',
    priceLine: 'เริ่ม $26/m² FOB เทียนจิน · MOQ 100 m² (สั่งทดลอง 50 m² ได้) · 20 วันหลังรับมัดจำ',
    ctaPrimary: 'ขอใบเสนอราคาภายใน 24 ชม.',
    ctaSecondary: 'ดูสเปกเต็ม',
    trust: ['ISO 9001:2015', 'EN 10244-2', 'BS 1722-14', 'SGS Tested'],
    heroStats: [
      { value: '76.2 × 12.7', label: 'มม. ช่องตา' },
      { value: '4.0 mm', label: 'ลวด เชื่อมทุกจุด' },
      { value: '240 g/m²', label: 'ชั้นชุบสังกะสี' },
    ],
    heroAlt:
      'รั้วกันปีน 358 สีเขียว RAL 6005 ที่ติดตั้งแล้วรอบสถานีไฟฟ้า แผงยึดด้วยสลักกับเสาเหล็กกล่อง',
    proofTitle: 'โรงงานเดียวกันทำทั้งลวด แผง และงานเคลือบ',
    proofStats: [
      { value: '12+', label: 'ปีที่ผลิต' },
      { value: '10,000 m²', label: 'พื้นที่โรงงาน' },
      { value: '5,000 ตัน', label: 'กำลังผลิตต่อปี' },
      { value: '30+', label: 'ประเทศที่จัดส่ง' },
    ],
    whyTitle: 'ทำไมต้องแผง 358 และทำไมต้องสั่งจากเรา',
    whySub:
      'ลวดตาข่ายราคาถูก — จนกระทั่งมีคนถือกรรไกรตัดลวดมาถึงรั้ว หน้านี้อธิบายแผงที่จบปัญหานั้น และโรงงานที่ทำซ้ำค่าเผื่อเดิมได้ทุกตู้คอนเทนเนอร์',
    why: [
      {
        title: 'เชื่อม ไม่ใช่สาน',
        desc: 'ทุกจุดตัดถูกเชื่อม แผงจึงเป็นแผ่นแข็งชิ้นเดียว ลวด 4.0 มม. ช่อง 76.2 × 12.7 มม. เปิดด้วยกรรไกรตัดลวดมือเปล่าไม่ได้ และช่องเล็กเกินกว่าจะวางปลายรองเท้าหรือเกี่ยวนิ้ว',
      },
      {
        title: 'โรงงานเดียว ค่าเผื่อชุดเดียว',
        desc: 'รีดลวด เชื่อม ชุบสังกะสี และพ่นสี อยู่ในโรงเดียวกัน แผง เสา และแถบยึดออกจากจิกเดียวกัน ช่วงเสา 2.5 ม. จึงประกอบถึงหน้างานได้โดยไม่ต้องเจาะเพิ่ม',
      },
      {
        title: 'อุปกรณ์ยึดไม่คลาย',
        desc: 'ทุกแผงมาพร้อมแถบยึด 40 × 5 มม. และสลักกันคลาย M8 ไม่มีขายึดทำที่หน้างาน ไม่มีช่องโหว่แนวเสา',
      },
      {
        title: 'ได้แบบก่อนจ่ายเงิน',
        desc: 'ส่งผังแนวรั้ว หรือรูปถ่ายพร้อมสายวัดระยะเสา เราส่งแบบ CAD การจัดแผง รายการเสา และรายการประตูกลับภายใน 48 ชั่วโมง ไม่คิดเงิน',
      },
    ],
    specTitle: 'สเปกรั้วกันปีน 358',
    specSub:
      'ต่อไปนี้คือช่วงผลิตมาตรฐาน นอกเหนือจากนี้ — ความกว้างแผง หน้าตัดเสา ระบบเคลือบ — รับทำเป็นงานสั่งเฉพาะ ไม่ปฏิเสธงาน',
    specRows: [
      ['ชนิดตาข่าย', 'แผงตาข่ายเชื่อม โปรไฟล์ 358'],
      ['ช่องตา', '76.2 × 12.7 มม. (3 นิ้ว × 0.5 นิ้ว)'],
      ['ขนาดลวด', '4.0 มม. เชื่อมทุกจุดตัด'],
      ['ความสูงแผง', '2.0 / 2.4 / 3.0 ม.'],
      ['ความกว้างแผง', '2.5 ม. มาตรฐาน'],
      ['เสา', 'เหล็กกล่อง 60 × 60 × 2.5 มม.; 80 × 80 × 3.0 มม. สำหรับแผง 3.0 ม.'],
      ['ระยะเสา', '2.5 ม.'],
      ['อุปกรณ์ยึด', 'แถบยึด 40 × 5 มม. + สลักกันคลาย M8'],
      ['การเคลือบ', 'ชุบสังกะสี 40–60 g/m² + พ่นสีฝุ่นโพลีเอสเตอร์ 60–80 µm; ชุบร้อน 240 g/m² (EN 10244-2) สำหรับชายฝั่ง'],
      ['สี', 'RAL 6005, 7016, 9005, 7035 — สีอื่นสั่งได้'],
      ['น้ำหนัก', 'ประมาณ 9.3 kg/m²'],
      ['มาตรฐาน', 'BS 1722-14, EN 10244-2, EN 13438'],
    ],
    optionsTitle: 'ตัวเลือกที่สั่งคู่กับแผงบ่อย',
    options: [
      'เสายอดตัว Y พร้อมลวดหนามสามเส้น สูงรวม 3.0–4.2 ม.',
      'ประตูบานเดี่ยวและบานคู่ ตาข่ายและสีเดียวกัน',
      'ขายึดลวดมีดโกนสำหรับคลังน้ำมันและชายแดน',
      'แผ่นบังสายตาหรือเหล็กเจาะรูเมื่อต้องปิดทัศนวิสัย',
      'ฐานคอนกรีตหรือแผ่นฐานสำหรับพื้นแข็ง',
    ],
    specNote:
      'ทุกแผงวางบนพาเลทไม้ เสามัดแยก อุปกรณ์ยึดบรรจุกล่อง — ครบชุดตามเครื่องหมายขนส่งแต่ละชุด ตู้คอนเทนเนอร์จึงขนถ่ายตามเลขช่วงเสาได้',
    appTitle: 'แนวรั้วที่ใช้แผงนี้',
    appSub: 'แนวรั้วหกประเภทที่การถูกตัดไม่ใช่ความไม่สะดวก แต่เป็นเหตุการณ์ด้านความปลอดภัย',
    applications: [
      {
        title: 'สถานีไฟฟ้า',
        desc: 'มองทะลุได้เพื่อการตรวจสอบ แต่กรรไกรตัดลวดเปิดไม่ได้ การไฟฟ้าจึงกำหนด 358 ในจุดที่ตาข่ายลูกโซ่ถูกตัดแล้วเสียหายร้ายแรง',
      },
      {
        title: 'ดาต้าเซ็นเตอร์',
        desc: 'พื้นที่หอผึ่งลมและเครื่องปั่นไฟต้องมีลมผ่าน แต่ต้องไม่มีใครตัดเข้ามาเงียบ ๆ แผงยึดด้วยสลักทะลุเสา ไม่ใช่ตะขอเกี่ยว',
      },
      {
        title: 'เรือนจำและทัณฑสถาน',
        desc: 'ไม่มีที่วางปลายเท้า ไม่มีที่เกี่ยวนิ้ว แถบยึดสลักทะลุ ไม่มีจุดให้ใช้งัด',
      },
      {
        title: 'สนามบินและด่านชายแดน',
        desc: 'เสายอดตัว Y พร้อมลวดหนามสามเส้น สูงรวม 3.0–4.2 ม. ทั้งฝั่งทางวิ่งและฝั่งพื้นที่ทั่วไป',
      },
      {
        title: 'คลังน้ำมันและโรงงานเคมี',
        desc: 'แนวรั้วกันปีน ประตูรถหน้าตัดและสีเดียวกัน ระบบเคลือบเลือกตามระดับการกัดกร่อนในพื้นที่',
      },
      {
        title: 'โรงงานน้ำประปาและสถานีสูบน้ำ',
        desc: 'พื้นที่อ่างเก็บน้ำและสถานีสูบน้ำ ที่ผู้บุกรุกมาพร้อมกรรไกรตัดลวด ไม่ใช่บันได',
      },
    ],
    productsTitle: 'ส่วนที่เหลือของแนวรั้ว จากโรงงานเดียวกัน',
    productsSub:
      'โรงงานเดียวกัน ค่าเผื่อเดียวกัน: ลวดคู่ 868, แผงกันปีนยอดหนาม, ลวดถักสนามกีฬา และรั้วชั่วคราว — เสนอราคารวมชุดเดียว',
    productsCta: 'ดูสินค้า',
    faqTitle: 'คำถามที่ผู้ซื้อถามก่อนสั่งครั้งแรก',
    faq: [
      {
        q: 'ปริมาณสั่งซื้อขั้นต่ำเท่าไร',
        a: '100 m² ต่อสเปก ประมาณสิบเจ็ดแผงขนาด 2.4 ม. × 2.5 ม. (แผงละ 6 ตร.ม.) สั่งทดลอง 50 m² ได้โดยมีค่าใช้จ่ายล็อตเล็ก',
      },
      {
        q: 'ตัดแผงหน้างานได้ไหม',
        a: 'ได้เฉพาะด้วยเครื่องเจียรมุมหรือกรรไกรไฮดรอลิก ลวด 4.0 มม. ที่เชื่อมทุกจุดตัด กรรไกรตัดลวดมือเปล่าทำไม่ได้ — นี่คือเหตุผลที่เลือกแผงนี้แทนตาข่ายลูกโซ่',
      },
      {
        q: 'แผงสูง 3 ม. ใช้เสาหน้าตัดไหน',
        a: '80 × 80 × 3.0 มม. หน้าตัด 60 × 60 × 2.5 มม. ใช้ได้ถึง 2.4 ม. บนพื้นปกติ พื้นที่ลมแรงหรือคิดแรงลมตามข้อกำหนดท้องถิ่นต้องเพิ่มขนาด',
      },
      {
        q: 'มีประตูเข้าชุดไหม',
        a: 'มี ประตูบานเดี่ยวและบานคู่ ตาข่าย 358 และสีเคลือบเดียวกัน พร้อมบานพับ กลอนพื้น ตัวปิดประตู และกล่องกุญแจ เสนอราคาในบรรทัดเดียวกับรั้ว',
      },
      {
        q: 'ระยะเวลาผลิตและวิธีบรรจุ',
        a: '20 วันหลังรับมัดจำสำหรับความสูงและสีมาตรฐาน แผงวางพาเลทไม้ เสามัดแยก อุปกรณ์บรรจุกล่อง',
      },
      {
        q: 'พื้นที่ชายฝั่งควรเลือกการเคลือบแบบไหน',
        a: 'ชุบกัลวาไนซ์ร้อน 240 g/m² ตาม EN 10244-2 และพ่นสีฝุ่นโพลีเอสเตอร์ทับหากต้องการสี ส่วนชุบสังกะสีทั่วไป + พ่นสี (40–60 g/m²) เหมาะกับพื้นที่ภายในประเทศ',
      },
      {
        q: 'ทำให้เข้ากับรั้วเดิมหน้างานได้ไหม',
        a: 'ได้ ส่งรูปถ่ายพร้อมสายวัดระยะเสา ช่องตา และขนาดลวด เราทำตามสเปกและสีเคลือบเดิม เพื่อให้ช่วงใหม่ต่อเนื่องเป็นรั้วเดียวกัน',
      },
    ],
    finalTitle: 'ส่งผังแนวรั้วมา รับตารางแผงพร้อมราคา',
    finalSub:
      'อีเมลฉบับเดียวบอกความยาวแนวรั้ว ความสูง และตำแหน่งประตูก็พอ เราตอบจำนวนแผง รายการเสา และราคา FOB หรือ CIF — ปกติภายในวันเดียวกัน ไม่เกิน 24 ชั่วโมง',
    finalPoints: [
      'แบบ CAD การจัดแผงและรายการเสา ฟรี',
      'FOB เทียนจิน หรือ CIF ถึงท่า',
      'ส่งแผงตัวอย่างก่อนสั่งทั้งล็อตได้',
    ],
    stickyQuote: 'ขอราคา',
    stickyChat: 'WhatsApp',
    formTitle: 'รับใบเสนอราคาภายใน 24 ชั่วโมง',
    formSub: 'FOB/CIF · ฟรีผังจัดแผงและรายการเสา',
    waText: 'สวัสดีครับ/ค่ะ ต้องการใบเสนอราคารั้วกันปีน 358',
    breadcrumb: 'รั้วกันปีน',
  },
};

/** 语种回退：ms/ar 已被 proxy 308 到 /en，这里再兜一层，避免构建期空转 */
export function getFenceCopy(locale: string): FenceCopy {
  return fenceCopy[locale] || fenceCopy.en;
}
