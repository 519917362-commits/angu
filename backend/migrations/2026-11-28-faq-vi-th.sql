-- 产品 FAQ 的越南语 / 泰语（2026-11-28）
--
-- 两件事：
-- 1) 4 款新写的 FAQ（菱形网、刀片刺绳、演唱会护栏、被动拦石网）只有 en/zh，
--    vi/th 是空数组，页面 `faq?.[locale] || faq.en` 直接回退英文——
--    泰越买家打开页面，问题能看懂，答案全是英文。
--    演唱会护栏已在 2026-11-28-stage-barrier-steel-aluminum.sql 里四语重写，这里只补剩下 3 款。
-- 2) 6 款共用模板的产品，en/zh 的 MOQ / 认证 / 交期 / 包装已纠错，
--    但 vi/th 还是旧模板（球场围网写 MOQ 1000 m²，实际 200 m²）。
--    同一页面上中文价签写 200 m²、越南语 FAQ 写 1000 m²，比没有翻译更糟。
--    这 6 款的 vi/th 问题顺序一致（0=MOQ 1=认证 2=交期 6=包装），用 json_set 精确替换这 4 条，
--    产品专属问题（网球场高度、PVC 选项、SS304/316 差异等）原样保留。
--
-- 数值全部对齐 products 表的 moq / price / specifications，与 en/zh 同一口径。
-- 幂等：json_set 重复执行结果相同。
-- 执行：sqlite3 inquiries.db < migrations/2026-11-28-faq-vi-th.sql

BEGIN;

-- ── 1) 三款空 FAQ 补 vi/th ──

-- chain-link-fence-50mm
UPDATE products SET
  faq_vi = '[{"q": "MOQ và giá mỗi cuộn là bao nhiêu?", "a": "MOQ 50 cuộn. Giá niêm yết 25 USD/cuộn, FOB Thiên Tân, cho dây 2.5 mm và lớp kẽm ≥60 g/m²; cuộn có loại 10, 15, 20 và 25 m nên giá tính theo chiều dài cuộn. Lớp kẽm dày (≥120 g/m²) và chiều cao trên 2.4 m báo giá theo đơn."}, {"q": "Thời gian sản xuất bao lâu và một container chứa được bao nhiêu?", "a": "7–15 ngày với quy cách tiêu chuẩn. 40HQ chứa khoảng 2.000 m², đóng 25 m mỗi cuộn trong màng HDPE."}, {"q": "Lưới đáp ứng tiêu chuẩn nào?", "a": "EN 10223-3 và ASTM A392, nhà máy có ISO 9001 và CE. Mỗi lô giao kèm chứng chỉ nhà máy ghi độ bền kéo thực tế của dây và khối lượng lớp kẽm — hai con số quyết định tuổi thọ hàng rào."}, {"q": "Chọn lớp kẽm 60 hay 120 g/m²?", "a": "60 g/m² là cấp tiêu chuẩn, dùng được 15–20 năm trong đất liền. Nên chỉ định 120 g/m² ở nơi có muối biển, SO₂ hoặc bụi phân bón: ở những môi trường này lớp phủ hỏng trước, không phải dây thép."}]',
  faq_th = '[{"q": "MOQ และราคาต่อม้วนเท่าไร?", "a": "MOQ 50 ม้วน ราคาป้าย 25 USD/ม้วน FOB เทียนจิน สำหรับลวด 2.5 มม. และสังกะสี ≥60 ก./ตร.ม. ม้วนมีขนาด 10, 15, 20 และ 25 ม. ราคาจึงคิดตามความยาวม้วน สังกะสีหนา (≥120 ก./ตร.ม.) และความสูงเกิน 2.4 ม. คิดราคาตามออเดอร์"}, {"q": "ผลิตนานแค่ไหน และหนึ่งตู้บรรจุได้เท่าไร?", "a": "7–15 วันสำหรับขนาดมาตรฐาน 40HQ บรรจุได้ราว 2,000 ตร.ม. ม้วนละ 25 ม. ห่อฟิล์ม HDPE"}, {"q": "ตาข่ายได้มาตรฐานใด?", "a": "EN 10223-3 และ ASTM A392 โรงงานมี ISO 9001 และ CE ทุกล็อตส่งพร้อมใบรับรองโรงงานที่ระบุค่าความต้านทานแรงดึงจริงของลวดและน้ำหนักชั้นสังกะสี — สองค่านี้กำหนดอายุการใช้งานของรั้ว"}, {"q": "เลือกสังกะสี 60 หรือ 120 ก./ตร.ม.?", "a": "60 ก./ตร.ม. เป็นระดับมาตรฐาน ใช้ได้ 15–20 ปีในพื้นที่ห่างทะเล ควรระบุ 120 ก./ตร.ม. ในพื้นที่ที่มีละอองเกลือ SO₂ หรือฝุ่นปุ๋ย เพราะสภาพเหล่านี้ชั้นเคลือบจะเสียก่อน ไม่ใช่ลวดเหล็ก"}]',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'chain-link-fence-50mm';

-- razor-barbed-wire-bto22
UPDATE products SET
  faq_vi = '[{"q": "MOQ và giá mỗi cuộn là bao nhiêu?", "a": "MOQ 100 cuộn. BTO-22, đường kính cuộn 450 mm, 7–15 m mỗi cuộn, giá niêm yết 12 USD/cuộn FOB Thiên Tân, cả lưỡi và dây lõi đều có lớp kẽm ≥120 g/m²."}, {"q": "Giao hàng nhanh không và một container chứa bao nhiêu cuộn?", "a": "5–10 ngày với BTO-22 tiêu chuẩn. 40HQ chứa khoảng 2.000 cuộn; cuộn được ép chặt và đai lại, nên trong container là chiều dài thật chứ không phải không khí."}, {"q": "Áp dụng tiêu chuẩn nào và nên xem chỉ tiêu gì?", "a": "YB/T 4361. Chỉ tiêu quyết định tuổi thọ là khối lượng kẽm trên cả lưỡi và dây lõi — ở đây ≥120 g/m². Loại lưỡi sáng bóng nhưng lõi mạ mỏng sẽ gỉ từ trong ra ngoài."}, {"q": "Có đổi được đường kính cuộn và khoảng cách kẹp không?", "a": "Được. Đường kính mở 450 mm là tiêu chuẩn; đường kính và số kẹp mỗi vòng (thường 3–5) được đặt theo giá đỡ trên tường hoặc triển khai mặt đất. Cuộn phi tiêu chuẩn phải xếp lịch sản xuất, cộng 3–5 ngày."}]',
  faq_th = '[{"q": "MOQ และราคาต่อขด?", "a": "MOQ 100 ขด BTO-22 ขดเส้นผ่านศูนย์กลาง 450 มม. ยาว 7–15 ม./ขด ราคาป้าย 12 USD/ขด FOB เทียนจิน ทั้งใบมีดและลวดแกนมีสังกะสี ≥120 ก./ตร.ม."}, {"q": "ส่งเร็วแค่ไหน และหนึ่งตู้บรรจุได้กี่ขด?", "a": "5–10 วันสำหรับ BTO-22 มาตรฐาน 40HQ บรรจุได้ราว 2,000 ขด ขดถูกอัดและรัดแน่น ตู้จึงบรรจุความยาวจริงไม่ใช่อากาศ"}, {"q": "ใช้มาตรฐานใด และควรดูค่าทดสอบใด?", "a": "YB/T 4361 ค่าที่กำหนดอายุการใช้งานคือน้ำหนักสังกะสีทั้งบนใบมีดและลวดแกน ซึ่งรุ่นนี้ ≥120 ก./ตร.ม. สินค้าที่ใบมีดเงาแต่แกนชุบบางจะขึ้นสนิมจากข้างในออกมา"}, {"q": "เปลี่ยนเส้นผ่านศูนย์กลางขดและระยะคลิปได้ไหม?", "a": "ได้ เส้นผ่านศูนย์กลางคลี่ 450 มม. เป็นมาตรฐาน เส้นผ่านศูนย์กลางและจำนวนคลิปต่อรอบ (ปกติ 3–5 ชิ้น) ตั้งตามขายึดบนกำแพงหรือการติดตั้งบนพื้น ขดนอกมาตรฐานต้องเข้าคิวผลิต เพิ่ม 3–5 วัน"}]',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'razor-barbed-wire-bto22';

-- passive-slope-protection-barrier-gl100
UPDATE products SET
  faq_vi = '[{"q": "MOQ và cách tính giá?", "a": "MOQ 200 mét dài. Hệ tiêu chuẩn từ 120 USD/mét dài, FOB Thiên Tân; chiều cao 3 m, 4 m, 5 m báo giá theo đơn. 40HQ chứa khoảng 90 m (ba bộ) dạng tháo rời trong thùng gỗ khung thép."}, {"q": "Cấp 100 kJ thực sự nghĩa là gì?", "a": "Đó là năng lượng va chạm mà toàn bộ hệ thống được thiết kế để hấp thụ mỗi lần theo ETAG 027. Lưới, cột và bộ hãm được tính cùng nhau cho con số đó — lưới 100 kJ gắn lên cột dày hơn không tạo thành hệ 100 kJ."}, {"q": "Thời gian giao hàng bao lâu?", "a": "15–25 ngày. Cột, lưới vòng, bộ hãm và neo được giao thành một bộ đồng bộ; giao từng phần là nguyên nhân phổ biến khiến công trường không thể đóng mái dốc đúng hạn."}, {"q": "Yêu cầu móng và neo thế nào?", "a": "Bê tông 600 × 600 × 600 mm với khoảng cách cột 10 m, cáp neo 16 mm sâu 5–8 m, cột HEA 140/160, bộ hãm ống nén. Khoảng cách cuối cùng do tính toán quỹ đạo đá rơi quyết định, không theo catalogue."}]',
  faq_th = '[{"q": "MOQ และวิธีคิดราคา?", "a": "MOQ 200 เมตรยาว ระบบมาตรฐานเริ่ม 120 USD/เมตรยาว FOB เทียนจิน สูง 3 ม. 4 ม. 5 ม. คิดราคาตามออเดอร์ 40HQ บรรจุได้ราว 90 ม. (สามชุด) แบบถอดชิ้นส่วนในลังไม้โครงเหล็ก"}, {"q": "ระดับ 100 kJ หมายถึงอะไร?", "a": "คือพลังงานกระแทกที่ทั้งระบบออกแบบให้ดูดซับต่อครั้งตาม ETAG 027 ตาข่าย เสา และชุดเบรกถูกออกแบบร่วมกันสำหรับค่านี้ — เอาตาข่าย 100 kJ ไปติดเสาที่หนากว่าไม่ได้ทำให้เป็นระบบ 100 kJ"}, {"q": "ระยะเวลาส่ง?", "a": "15–25 วัน เสา ตาข่ายวงแหวน ชุดเบรก และสมอส่งเป็นชุดที่จับคู่กัน การส่งแยกส่วนเป็นสาเหตุที่พบบ่อยที่สุดที่ทำให้หน้างานปิดลาดไม่ได้ตามกำหนด"}, {"q": "ข้อกำหนดฐานรากและสมอ?", "a": "คอนกรีต 600 × 600 × 600 มม. ที่ระยะเสา 10 ม. สลิงสมอ 16 มม. ลึก 5–8 ม. เสา HEA 140/160 พร้อมชุดเบรกท่ออัด ระยะสุดท้ายกำหนดโดยการคำนวณเส้นทางหินร่วง ไม่ใช่ตามแคตตาล็อก"}]',
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'passive-slope-protection-barrier-gl100';

-- ── 2) 六款模板 FAQ：只换 MOQ / 认证 / 交期 / 包装四条 ──

-- crimped-wire-mesh-10mm（不锈钢轧花网，实际 MOQ 10 m²，旧模板写 1000 m²）
UPDATE products SET
  faq_vi = json_set(faq_vi,
    '$[0].a', 'MOQ là 10 m² mỗi quy cách. Đây là lưới thép không gỉ bán theo diện tích, nên mức tối thiểu là một thùng gỗ chứ không phải một container.',
    '$[1].a', 'ISO 9001. Lưới sản xuất theo ASTM A478 và ISO 4783, mỗi thùng giao kèm chứng chỉ nhà máy ghi đường kính dây, độ bền kéo và mác hợp kim thực tế — 304 hoặc 316.',
    '$[2].a', '7–15 ngày. 40HQ chứa khoảng 800 m², đóng trong thùng gỗ.',
    '$[6].a', 'Thùng gỗ. Khổ rộng 1.0–1.5 m, cắt dài tới 6.0 m, nên đoạn dài không phải nối.'
  ),
  faq_th = json_set(faq_th,
    '$[0].a', 'MOQ 10 ตร.ม. ต่อขนาด เป็นตาข่ายสแตนเลสที่ขายตามพื้นที่ ขั้นต่ำจึงเป็นหนึ่งลังไม้ ไม่ใช่หนึ่งตู้',
    '$[1].a', 'ISO 9001 ตาข่ายผลิตตาม ASTM A478 และ ISO 4783 แต่ละลังส่งพร้อมใบรับรองโรงงานระบุขนาดลวด ค่าความต้านทานแรงดึง และเกรด alloy จริง — 304 หรือ 316',
    '$[2].a', '7–15 วัน 40HQ บรรจุได้ราว 800 ตร.ม. บรรจุในลังไม้',
    '$[6].a', 'ลังไม้ แผงกว้าง 1.0–1.5 ม. ตัดยาวได้ถึง 6.0 ม. แนวยาวจึงไม่ต้องต่อ'
  ),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'crimped-wire-mesh-10mm';

-- cattle-fence-150mm（牧场网按卷卖，50 卷 × 50 m）
UPDATE products SET
  faq_vi = json_set(faq_vi,
    '$[0].a', 'MOQ 50 cuộn. Mỗi cuộn 50 m, nên đơn tối thiểu tương đương 2.5 km hàng rào ở cả bốn chiều cao.',
    '$[1].a', 'ISO 9001 và CE. Dây thép đạt ASTM A116 và AS/NZS 2423, phiếu nhà máy ghi cấp kẽm — Class 1 (≥120 g/m²) hoặc Class 3 (≥230 g/m²).',
    '$[2].a', '7–15 ngày. 40HQ chứa khoảng 640 cuộn.',
    '$[6].a', 'Cuộn được đai lại, chuẩn 50 m. Cuộn 100 m và 200 m có theo yêu cầu.'
  ),
  faq_th = json_set(faq_th,
    '$[0].a', 'MOQ 50 ม้วน ม้วนละ 50 ม. ยอดสั่งขั้นต่ำจึงเท่ากับแนวรั้ว 2.5 กม. ในทุกระดับความสูง',
    '$[1].a', 'ISO 9001 และ CE ลวดได้มาตรฐาน ASTM A116 และ AS/NZS 2423 ใบรับรองโรงงานระบุชั้นสังกะสี — Class 1 (≥120 ก./ตร.ม.) หรือ Class 3 (≥230 ก./ตร.ม.)',
    '$[2].a', '7–15 วัน 40HQ บรรจุได้ราว 640 ม้วน',
    '$[6].a', 'ม้วนรัดด้วยแถบ มาตรฐาน 50 ม. มีขนาด 100 ม. และ 200 ม. ตามสั่ง'
  ),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'cattle-fence-150mm';

-- stadium-fence-50mm（球场围网，实际 200 m² / 7–15 天，旧模板 1000 m² / 15–20 天）
UPDATE products SET
  faq_vi = json_set(faq_vi,
    '$[0].a', 'MOQ 200 m², tương đương khoảng 67 m hàng rào cao 3 m. Đơn thử nhỏ hơn được báo giá theo bộ cuộn, cột và phụ kiện cố định.',
    '$[1].a', 'ISO 9001. Lưới đạt ASTM A392 và EN 10223-2, chứng chỉ nhà máy ghi độ bền kéo thực tế của dây và khối lượng kẽm từng lô.',
    '$[2].a', '7–15 ngày. 40HQ chứa khoảng 1.200 m².',
    '$[6].a', 'Cuộn bọc màng HDPE, mỗi cuộn 10, 15 hoặc 25 m; cột và phụ kiện đóng thùng riêng trong cùng container.'
  ),
  faq_th = json_set(faq_th,
    '$[0].a', 'MOQ 200 ตร.ม. ประมาณ 67 ม. ของรั้วสูง 3 ม. ออเดอร์ทดลองที่เล็กกว่านี้คิดราคาเป็นชุดม้วน เสา และอุปกรณ์ยึด',
    '$[1].a', 'ISO 9001 ตาข่ายได้มาตรฐาน ASTM A392 และ EN 10223-2 ใบรับรองโรงงานระบุค่าความต้านทานแรงดึงจริงของลวดและน้ำหนักสังกะสีแต่ละล็อต',
    '$[2].a', '7–15 วัน 40HQ บรรจุได้ราว 1,200 ตร.ม.',
    '$[6].a', 'ม้วนห่อฟิล์ม HDPE ม้วนละ 10, 15 หรือ 25 ม. เสาและอุปกรณ์บรรจุลังไม้แยก ส่งในตู้เดียวกัน'
  ),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'stadium-fence-50mm';

-- steel-barbed-wire-12x14（刺绳按卷卖，100 卷 × 200 m）
UPDATE products SET
  faq_vi = json_set(faq_vi,
    '$[0].a', 'MOQ 100 cuộn. Mỗi cuộn 200 m, đơn tối thiểu là 20 km dây.',
    '$[1].a', 'Dây đạt ASTM A121 và YB/T 4028, mạ kẽm nhúng nóng ≥80 g/m². Chứng chỉ nhà máy của lô ghi khối lượng kẽm và độ bền kéo.',
    '$[2].a', '5–10 ngày. 40HQ chứa khoảng 1.000 cuộn.',
    '$[6].a', 'Cuộn đai lại, mỗi cuộn 200 m, khoảng 25 kg/cuộn.'
  ),
  faq_th = json_set(faq_th,
    '$[0].a', 'MOQ 100 ขด ขดละ 200 ม. ยอดสั่งขั้นต่ำคือลวด 20 กม.',
    '$[1].a', 'ลวดได้มาตรฐาน ASTM A121 และ YB/T 4028 ชุบสังกะสีร้อน ≥80 ก./ตร.ม. ใบรับรองโรงงานของล็อตระบุน้ำหนักสังกะสีและค่าความต้านทานแรงดึง',
    '$[2].a', '5–10 วัน 40HQ บรรจุได้ราว 1,000 ขด',
    '$[6].a', 'ขดรัดด้วยแถบ ขดละ 200 ม. หนักราว 25 กก./ขด'
  ),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'steel-barbed-wire-12x14';

-- heavy-duty-blast-barrier-2.5m（20 延米 = 8 片，20–35 天）
UPDATE products SET
  faq_vi = json_set(faq_vi,
    '$[0].a', 'MOQ 20 mét dài — tám tấm 2.5 m.',
    '$[1].a', 'Tấm được thử theo ASTM F2781 và DOS SD-STD-02: chịu nổ 20 psi (138 kPa) và chịu va xe 1.500 kg ở 30 km/h.',
    '$[2].a', '20–35 ngày. 40HQ chứa khoảng 90 tấm trong thùng gỗ khung thép.',
    '$[6].a', 'Thùng gỗ khung thép; tấm, cột 100×80×4.0 mm và chân chống giao thành một bộ đồng bộ.'
  ),
  faq_th = json_set(faq_th,
    '$[0].a', 'MOQ 20 เมตรยาว — แปดแผง 2.5 ม.',
    '$[1].a', 'แผงทดสอบตาม ASTM F2781 และ DOS SD-STD-02: รับแรงระเบิด 20 psi (138 kPa) และแรงกระแทกรถ 1,500 กก. ที่ 30 กม./ชม.',
    '$[2].a', '20–35 วัน 40HQ บรรจุได้ราว 90 แผง ในลังไม้โครงเหล็ก',
    '$[6].a', 'ลังไม้โครงเหล็ก แผง เสา 100×80×4.0 มม. และขาค้ำส่งเป็นชุดเดียว'
  ),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'heavy-duty-blast-barrier-2.5m';

-- hexagonal-wire-mesh-25mm（50 卷 × 30 m × 1.0 m = 1,500 m²）
UPDATE products SET
  faq_vi = json_set(faq_vi,
    '$[0].a', 'MOQ 50 cuộn. Cuộn tiêu chuẩn 30 m × 1.0 m, tức 1.500 m².',
    '$[1].a', 'ISO 9001 và CE. Lưới đạt EN 10223-2 và ASTM A975; kẽm nhúng nóng sau khi dệt, tiêu chuẩn ≥80 g/m² hoặc dày ≥120 g/m².',
    '$[2].a', '5–12 ngày. 40HQ chứa khoảng 2.000 cuộn.',
    '$[6].a', 'Cuộn bọc màng HDPE, mỗi cuộn 30 m; cuộn 10 m và 50 m theo yêu cầu.'
  ),
  faq_th = json_set(faq_th,
    '$[0].a', 'MOQ 50 ม้วน ม้วนมาตรฐาน 30 ม. × 1.0 ม. เท่ากับ 1,500 ตร.ม.',
    '$[1].a', 'ISO 9001 และ CE ตาข่ายได้มาตรฐาน EN 10223-2 และ ASTM A975 ชุบสังกะสีร้อนหลังทอ มาตรฐาน ≥80 ก./ตร.ม. หรือหนา ≥120 ก./ตร.ม.',
    '$[2].a', '5–12 วัน 40HQ บรรจุได้ราว 2,000 ม้วน',
    '$[6].a', 'ม้วนห่อฟิล์ม HDPE ม้วนละ 30 ม. มีขนาด 10 ม. และ 50 ม. ตามสั่ง'
  ),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'hexagonal-wire-mesh-25mm';

COMMIT;
