/**
 * 声屏障落地页 FAQ —— 单一数据源。
 *
 * 之前有两份：FaqSection.tsx 里是完整答案，page.tsx 的 faqJsonLd 里是精简版，
 * 两份文案不一致。FAQPage 结构化数据要求答案与页面可见内容一致，
 * 所以统一到这里，页面渲染与 JSON-LD 都读这一份。
 */
export interface FaqItem {
  q: string;
  a: string;
}

export const noiseBarrierFaqs: Record<string, FaqItem[]> = {
  en: [
    {
      q: 'What is the delivery time to Vietnam/Thailand?',
      a: '10–20 days production + 7–14 days sea freight to Ho Chi Minh, Hai Phong, Bangkok, or Laem Chabang. Total lead time approximately 20–30 days counted from the date the deposit is received.',
    },
    {
      // 英文页此前只用 noise barrier 一种说法（全文 28 次），sound barrier /
      // acoustic barrier / noise wall 各 0 次，而 meta description 里却在写
      // "highway sound walls, industrial acoustic barriers" —— 富结果承诺的词，
      // 落地页一个都没有。这一条同时解决「买家分不清三个词」和同义词覆盖。
      q: 'Is a noise barrier the same as a sound barrier or an acoustic barrier?',
      a: 'Yes — noise barrier, sound barrier, acoustic barrier and noise wall all describe the same wall: a barrier built between a noise source and the people who hear it. The words split by trade, not by product. Highway authorities say sound wall for the long roadside runs, consultants write acoustic barrier in tender documents, and buyers in the US and the Middle East usually ask for a sound barrier. What actually changes the result is the panel build-up — absorptive face towards the source, mass and cavity depth set by the insertion loss you have to meet. Whichever term you use, we quote the same system.',
    },
    {
      q: 'Do you provide CAD drawings and structural calculations?',
      a: 'Yes. We provide free CAD drawings, wind load calculations, and structural analysis for your project. Acoustic test reports for our panels are available on request from our sales manager. Just send us your project specifications.',
    },
    {
      q: 'What does the quotation include?',
      a: 'FOB or CIF quotation includes: acoustic panels + H-posts + base plates + bolts + rubber seals. Excludes on-site installation (field engineer support available at additional cost).',
    },
    {
      q: 'What is the Minimum Order Quantity (MOQ)?',
      a: 'Minimum order quantity depends on the model, not a site-wide minimum. Compare the equipment, standard metal, transparent and fully enclosed models in the selection table above. Confirm minimum quantities for custom configurations when requesting a quote.',
    },
    {
      q: 'What is the warranty policy?',
      a: '5-year warranty on hot-dip galvanizing against rust, subject to the written warranty terms in the sales contract. Design service life 15+ years in tropical climate conditions.',
    },
    {
      q: 'Can I customize colors and dimensions?',
      a: 'Yes. Panel dimensions customizable: 2.0m / 2.5m / 3.0m / 4.0m. Colors per RAL chart, polyester or PVDF powder coating available.',
    },
    {
      // 正文规格表里有 Insertion Loss 10–15 dB(A)，但 FAQ 里一条都没有，
      // 而「how many decibels does a noise barrier reduce」是这一行的核心长尾。
      // 顺带把「插入损失不是板子的固定参数」讲清楚，避免买家拿 10 dB 当承诺值。
      q: 'How many decibels does a noise barrier actually cut?',
      a: 'Our standard 100 mm steel cassette measures 10–15 dB(A) insertion loss; a fully enclosed tunnel that closes over the source reaches 20–30 dB(A). Insertion loss is not a fixed number for the panel — it depends on the frequency of the noise, the height of the wall relative to both source and receiver, and how far the barrier runs past the last receiver. A wall that stops 150 m short of the property line delivers almost nothing at the far end. Send us the source level and the boundary limit you have to meet, and we will size the height and the run.',
    },
    {
      q: 'How can I reach your team quickly?',
      a: 'WhatsApp and email are our primary channels. WhatsApp +86 188 0318 9797 (answered during working hours, Mon–Fri 8:30–18:00 and Sat 9:00–13:00 UTC+8) or email annie@angumesh.com, which we reply to within 24 hours. The quote form on this page reaches the same inbox.',
    },
  ],
  zh: [
    {
      q: '发货到越南/泰国需要多长时间？',
      a: '生产 10–20 天 + 海运 7–14 天到胡志明、海防、曼谷或林查班港。自定金到账起约 20–30 天到货。',
    },
    {
      // 中文市场的叫法更乱：声屏障 / 隔音墙 / 隔声屏障 / 隔音屏 混用。
      // 与英文条同位置，四语 FAQ 结构保持一致（vi/th 早就有这条）。
      q: '声屏障、隔音墙、隔声屏障是一回事吗？',
      a: '是一回事。声屏障、隔音墙、隔声屏障、隔音屏、声屏障板，行业里混着用，指的都是立在噪声源和受声点之间那道墙。叫法按行业分：公路与铁路系统习惯叫声屏障或隔音墙，设计院在招标文件里写隔声屏障，市政项目有时写隔音屏。真正决定效果的不是名字，是板体构造——朝向声源一侧做吸声面，面密度和空腔深度按你要满足的插入损失定。不管您说声屏障还是隔音墙，我们报的是同一套系统。',
    },
    {
      q: '提供 CAD 图纸和结构计算吗？',
      a: '提供。免费提供 CAD 图纸、抗风荷载计算和结构分析；面板的声学检测报告可向销售经理索取。只需发送项目参数即可。',
    },
    {
      q: '报价包含哪些内容？',
      a: 'FOB/CIF 报价包含：吸隔声板 + H 型钢立柱 + 底板法兰 + 螺栓 + 橡胶密封条。不含现场安装（可派工程师到场，另计费用）。',
    },
    {
      q: '最小起订量 (MOQ) 是多少？',
      a: '起订量按型号区分，不是全站统一值。设备声屏障、常用金属款、透明款和全封闭款请分别查看上方选型表。非标规格的起订量请在询价时确认。',
    },
    {
      q: '保修政策是什么？',
      a: '热镀锌防锈保修 5 年，具体条款以销售合同书面约定为准。热带气候条件下设计使用寿命 15+ 年。',
    },
    {
      q: '可以定制颜色和尺寸吗？',
      a: '可以。面板尺寸可选 2.0m / 2.5m / 3.0m / 4.0m。颜色按 RAL 色卡，聚酯或氟碳粉末喷涂。',
    },
    {
      q: '声屏障实际能降多少分贝？',
      a: '标准 100mm 钢制板体插入损失 10–15 dB(A)；全封闭隧道因顶部封住声源，可达 20–30 dB(A)。插入损失不是板子的固定参数——它取决于噪声频率、墙体相对声源与受声点的高度，以及屏障在最后一个受声点之外还延伸了多远。离厂界还差 150 米就收尾的墙，尾端几乎不起作用。把声源声级和你要满足的厂界限值发给我们，我们按此定高度和长度。',
    },
    {
      q: '怎样最快联系到你们？',
      a: 'WhatsApp 与邮箱是我们的主要渠道。WhatsApp：+86 188 0318 9797，工作时间内（周一至周五 8:30–18:00，周六 9:00–13:00，UTC+8）直接应答；邮箱：annie@angumesh.com，24 小时内回复。本页的报价表单会进入同一个收件箱。',
    },
  ],
  vi: [
    {
      q: 'Thời gian giao hàng tường chắn âm đến Việt Nam là bao lâu?',
      a: 'Từ 10–20 ngày sản xuất + 7–14 ngày vận chuyển biển đến cảng Hồ Chí Minh hoặc Hải Phòng. Tổng thời gian thực tế khoảng 20–30 ngày kể từ ngày nhận tiền đặt cọc.',
    },
    {
      // 越南买家确实分不清这两个词（tấm cách âm 在本地常指室内隔音板/棉），
      // 用一问一答把「墙体」与「单块板」分开，两个主词各出现多次且不显堆砌。
      q: 'Tường chắn âm và tấm cách âm khác nhau thế nào?',
      a: 'Tường chắn âm là cả hệ thống hoàn chỉnh: các tấm chắn âm gắn lên trụ thép H, neo xuống móng bê tông, dùng cho mặt đường cao tốc, vành đai khu công nghiệp và cầu — đây là hạng mục trong hồ sơ dự án. Tấm cách âm (tấm chắn âm) chỉ là một tấm panel đơn lẻ dày 80–100mm mà chúng tôi sản xuất, khách có thể mua riêng để thay thế hoặc tự lắp. Nếu bạn đang làm dự án giảm ồn, hãy đặt cả tường chắn âm; nếu chỉ cần vật liệu, đặt tấm là đủ.',
    },
    {
      q: 'Có hỗ trợ bản vẽ CAD và tính toán kết cấu không?',
      a: 'Có. Chúng tôi cung cấp miễn phí bản vẽ CAD, tính toán tải trọng gió, và phân tích kết cấu cho tường chắn âm của dự án bạn. Báo cáo thử nghiệm âm học của tấm panel có thể yêu cầu từ quản lý kinh doanh. Chỉ cần gửi yêu cầu kèm thông số dự án.',
    },
    {
      q: 'Báo giá bao gồm những gì?',
      a: 'Báo giá FOB hoặc CIF bao gồm: tấm chắn âm + trụ H + đế bản + bu lông + gioăng cao su. Không bao gồm phí lắp dựng tại công trường (có thể cử kỹ sư giám sát với chi phí phụ).',
    },
    {
      q: 'Số lượng đặt hàng tối thiểu (MOQ) là bao nhiêu?',
      a: 'Số lượng đặt hàng tối thiểu thay đổi theo mẫu. Xem bảng chọn mẫu ở trên để so sánh tấm chắn cho thiết bị, tấm kim loại, tấm trong suốt và hệ kín. Xác nhận số lượng cho cấu hình tùy chỉnh khi yêu cầu báo giá.',
    },
    {
      q: 'Chính sách bảo hành như thế nào?',
      a: 'Bảo hành 5 năm cho lớp mạ kẽm nhúng nóng chống rỉ sét, điều khoản cụ thể theo hợp đồng mua bán bằng văn bản. Tuổi thọ thiết kế của tường chắn âm là 15+ năm trong điều kiện khí hậu nhiệt đới tại Việt Nam.',
    },
    {
      q: 'Có thể tùy chỉnh màu sắc và kích thước tấm không?',
      a: 'Có. Kích thước tấm chắn âm tùy chỉnh 2.0m / 2.5m / 3.0m / 4.0m. Màu sắc theo bảng RAL, sơn tĩnh điện polyester hoặc PVDF.',
    },
    {
      // 越南买家问得最多的是「能降多少 dB」，正文规格表里有 insertion loss
      // 但问答里没有，补一条把 10–15 dB(A) 与前提条件一起讲清。
      q: 'Tường chắn âm giảm được bao nhiêu decibel?',
      a: 'Tấm panel thép tiêu chuẩn dày 100 mm có độ suy giảm chèn (insertion loss) 10–15 dB(A); với đường hầm kín che phủ nguồn ồn, mức này đạt 20–30 dB(A). Độ suy giảm không phải hằng số của tấm panel — nó phụ thuộc tần số nguồn ồn, chiều cao tường so với nguồn và điểm thu, và việc tường có kéo dài vượt qua điểm thu cuối cùng hay không. Một bức tường dừng sớm 150 m trước ranh giới gần như mất tác dụng ở đoạn cuối. Hãy gửi mức ồn nguồn và giới hạn cho phép tại ranh giới, chúng tôi sẽ tính chiều cao và chiều dài.',
    },
    {
      q: 'Làm sao để liên hệ nhanh nhất với quý công ty?',
      a: 'WhatsApp và email là hai kênh chính của chúng tôi. WhatsApp: +86 188 0318 9797 (trả lời trong giờ làm việc, thứ Hai–thứ Sáu 8:30–18:00, thứ Bảy 9:00–13:00, UTC+8). Email: annie@angumesh.com, phản hồi trong 24 giờ. Biểu mẫu báo giá trên trang này cũng gửi về cùng hộp thư đó.',
    },
  ],
  th: [
    {
      q: 'จัดส่งกำแพงกันเสียงถึงประเทศไทยใช้เวลานานเท่าไหร่?',
      a: 'ผลิต 10–20 วัน + ขนส่งทางเรือ 7–14 วัน ถึงท่าเรือกรุงเทพฯ หรือแหลมฉบัง รวมประมาณ 20–30 วันนับจากวันที่ได้รับเงินมัดจำ',
    },
    {
      // 泰语里 แผงกั้นเสียง（单块屏障板）与 กำแพงกันเสียง（整道隔音墙）是两个词，
      // 询盘里最常被混用。用一问一答把差别讲清，两个词各自获得自然词频。
      q: 'กำแพงกันเสียง กับแผงกั้นเสียง ต่างกันอย่างไร?',
      a: 'กำแพงกันเสียง คือระบบที่ประกอบเสร็จสมบูรณ์ ทั้งแนวกำแพงที่ยึดแผงเข้ากับเสาเหล็ก H แล้วยึดลงฐานคอนกรีต ใช้ริมทางหลวง เขตโรงงาน และสะพาน ซึ่งเป็นรายการในแบบก่อสร้างของโครงการ ส่วนแผงกั้นเสียง คือแผงเดี่ยวหนา 80–100 มม. ที่เราผลิต ลูกค้าซื้อแยกเพื่อเปลี่ยนของเดิมหรือนำไปติดตั้งเองได้ หากต้องการแก้ปัญหาเสียงทั้งโครงการ ควรสั่งเป็นกำแพงกันเสียง ถ้าต้องการเพียงวัสดุ สั่งแผงอย่างเดียวพอ',
    },
    {
      q: 'มีบริการแบบ CAD และคำนวณโครงสร้างไหม?',
      a: 'มี เราให้บริการแบบ CAD คำนวณแรงลม และวิเคราะห์โครงสร้างสำหรับกำแพงกันเสียงของโครงการฟรี และรายงานผลทดสอบทางเสียงของแผงสามารถขอได้จากผู้จัดการฝ่ายขาย เพียงส่งข้อมูลโครงการมาให้เรา',
    },
    {
      q: 'ใบเสนอราคารวมอะไรบ้าง?',
      a: 'FOB/CIF รวม: แผงกั้นเสียง + เสา H + แผ่นฐาน + นอต + ปะเก็นยาง ไม่รวมค่าติดตั้งที่หน้างาน (สามารถส่งวิศวกรไปควบคุมได้โดยมีค่าใช้จ่ายเพิ่ม)',
    },
    {
      q: 'จำนวนสั่งซื้อขั้นต่ำ (MOQ) เท่าไหร่?',
      a: 'ยอดสั่งขั้นต่ำขึ้นอยู่กับรุ่น ดูตารางด้านบนเพื่อเปรียบเทียบแผงสำหรับเครื่องจักร แผงโลหะ แผงโปร่งใส และระบบปิดล้อม สำหรับสเปกพิเศษให้ยืนยันยอดขั้นต่ำเมื่อขอใบเสนอราคา',
    },
    {
      q: 'นโยบายรับประกันเป็นอย่างไร?',
      a: 'รับประกัน 5 ปี สำหรับการชุบกัลวาไนซ์กันสนิม ตามเงื่อนไขที่ระบุในสัญญาซื้อขาย และอายุการใช้งานออกแบบของกำแพงกันเสียง 15+ ปี ในสภาพอากาศร้อนชื้นของไทย',
    },
    {
      q: 'สามารถสั่งสีและขนาดแผงพิเศษได้ไหม?',
      a: 'ได้ ขนาดแผงกั้นเสียงปรับได้ 2.0 / 2.5 / 3.0 / 4.0 ม. สีตาม RAL เคลือบสีฝุ่น polyester หรือ PVDF',
    },
    {
      q: 'กำแพงกันเสียงลดเสียงได้กี่เดซิเบล?',
      a: 'แผงเหล็กมาตรฐานหนา 100 มม. มีค่าการสูญเสียจากการแทรก (insertion loss) 10–15 dB(A) ส่วนอุโมงค์ปิดล้อมที่คลุมแหล่งกำเนิดเสียงได้จะอยู่ที่ 20–30 dB(A) ค่านี้ไม่ใช่ค่าคงที่ของแผง แต่ขึ้นกับความถี่ของเสียง ความสูงของกำแพงเทียบกับแหล่งกำเนิดและจุดรับ และระยะที่กำแพงยื่นเลยจุดรับสุดท้าย กำแพงที่หยุดก่อนแนวเขต 150 เมตรจะแทบไม่ช่วยอะไรในช่วงท้าย ส่งระดับเสียงต้นทางและค่าจำกัดที่แนวเขตมาให้เรา เราจะคำนวณความสูงและความยาวให้',
    },
    {
      q: 'ติดต่อทีมงานได้เร็วที่สุดทางไหน?',
      a: 'WhatsApp และอีเมลเป็นช่องทางหลักของเรา WhatsApp: +86 188 0318 9797 (ตอบในเวลาทำการ จ.–ศ. 8:30–18:00, ส. 9:00–13:00, UTC+8) อีเมล: annie@angumesh.com ตอบกลับภายใน 24 ชั่วโมง แบบฟอร์มขอใบเสนอราคาบนหน้านี้ส่งเข้าไปยังอีเมลเดียวกัน',
    },
  ],
  ms: [
    {
      q: 'Berapa lama masa penghantaran ke Malaysia dan GCC?',
      a: 'Pengeluaran 10–15 hari + pengangkutan laut 7–14 hari ke Pelabuhan Klang, Tanjung Pelepas, Jebel Ali atau Dammam. Jumlah masa dari pengesahan pesanan kira-kira 20–30 hari.',
    },
    {
      q: 'Adakah anda menyediakan lukisan CAD dan pengiraan struktur?',
      a: 'Ya. Kami menyediakan lukisan CAD, pengiraan beban angin dan analisis struktur secara percuma. Hantar sahaja spesifikasi projek anda kepada kami.',
    },
    {
      q: 'Apakah yang termasuk dalam sebut harga?',
      a: 'Sebut harga FOB atau CIF termasuk: panel akustik + tiang H + plat asas + bolt + kedap getah. Tidak termasuk pemasangan di tapak (sokongan jurutera lapangan tersedia dengan kos tambahan).',
    },
    {
      q: 'Apakah Kuantiti Pesanan Minimum (MOQ)?',
      a: 'MOQ 50 m² untuk panel akustik standard. Bagi projek besar (>5,000 m²) kami menawarkan harga diskaun khas dan penghantaran berperingkat.',
    },
    {
      q: 'Apakah dasar jaminan?',
      a: 'Jaminan 5 tahun terhadap karat pada galvanisasi hot-dip. Hayat reka bentuk 15+ tahun dalam keadaan iklim tropika dan gurun.',
    },
    {
      q: 'Bolehkah saya menyesuaikan warna dan dimensi?',
      a: 'Boleh. Dimensi panel boleh disesuaikan: 2.0m / 2.5m / 3.0m / 4.0m. Warna mengikut carta RAL, salutan serbuk poliester atau PVDF tersedia.',
    },
    {
      q: 'Bagaimana cara menghubungi pasukan anda dengan cepat?',
      a: 'WhatsApp dan e-mel ialah saluran utama kami. WhatsApp: +86 188 0318 9797 (dijawab dalam waktu pejabat, Isnin–Jumaat 8:30–18:00, Sabtu 9:00–13:00, UTC+8). E-mel: annie@angumesh.com, kami balas dalam 24 jam. Borang sebut harga di halaman ini masuk ke peti masuk yang sama.',
    },
  ],
  ar: [
    {
      q: 'ما مدة التسليم إلى دول الخليج؟',
      a: 'إنتاج 10–15 يومًا + شحن بحري 7–14 يومًا إلى جبل علي أو الدمام أو جدة. إجمالي المدة من تأكيد الطلب نحو 20–30 يومًا.',
    },
    {
      q: 'هل تقدمون رسومات CAD وحسابات إنشائية؟',
      a: 'نعم. نقدم رسومات CAD وحسابات أحمال الرياح وتحليلًا إنشائيًا مجانًا. أرسل لنا مواصفات مشروعك فقط.',
    },
    {
      q: 'ماذا يشمل عرض السعر؟',
      a: 'عرض سعر FOB أو CIF يشمل: الألواح الصوتية + أعمدة H + قواعد التثبيت + المسامير + الحشوات المطاطية. لا يشمل التركيب في الموقع (يتوفر دعم مهندس ميداني بتكلفة إضافية).',
    },
    {
      q: 'ما الحد الأدنى لكمية الطلب (MOQ)؟',
      a: 'الحد الأدنى 50 م² للألواح الصوتية القياسية. وللمشاريع الكبيرة (أكثر من 5,000 م²) نقدم أسعارًا مخفضة وتسليمًا على مراحل.',
    },
    {
      q: 'ما سياسة الضمان؟',
      a: 'ضمان 5 سنوات ضد الصدأ للجلفنة بالغمس الساخن. العمر التصميمي 15+ سنة في ظروف المناخ الحار والغبار.',
    },
    {
      q: 'هل يمكن تخصيص الألوان والأبعاد؟',
      a: 'نعم. أبعاد الألواح قابلة للتخصيص: 2.0 م / 2.5 م / 3.0 م / 4.0 م. الألوان حسب مخطط RAL، ويتوفر طلاء بودرة بوليستر أو PVDF.',
    },
    {
      q: 'كيف يمكنني التواصل مع فريقكم بسرعة؟',
      a: 'واتساب والبريد الإلكتروني هما قناتنا الأساسية. واتساب: ‎+86 188 0318 9797 (نرد خلال ساعات العمل، الاثنين–الجمعة 8:30–18:00 والسبت 9:00–13:00 بتوقيت UTC+8). البريد: annie@angumesh.com، نرد خلال 24 ساعة. نموذج طلب عرض السعر في هذه الصفحة يصل إلى صندوق البريد نفسه.',
    },
  ],
};

export function getNoiseBarrierFaqs(locale: string): FaqItem[] {
  return noiseBarrierFaqs[locale] || noiseBarrierFaqs.en;
}
