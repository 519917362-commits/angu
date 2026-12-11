-- Run with sqlite3 -bail. Review current content before applying to production.
BEGIN IMMEDIATE;
UPDATE products SET
  description_en = replace(description_en, '600–800 m² fits a 40 ft high-cube, which keeps a 5,000 m² project to seven or eight containers instead of a break-bulk shipment.', 'Request a loading plan based on the panel dimensions, the packing method and whether posts are included.'),
  description_zh = replace(description_zh, '一个 40 尺高柜装 600–800 m²，5000 m² 的项目是七八个柜子，不用走散货。', '装柜方案按面板尺寸、包装方式及是否包含立柱核算，请在询价时确认。'),
  description_vi = replace(description_vi, 'Một container 40HC chứa 600–800 m², nên dự án 5.000 m² chỉ cần bảy tám container.', 'Hãy yêu cầu phương án xếp container dựa trên kích thước tấm, quy cách đóng gói và việc có kèm trụ hay không.'),
  description_th = replace(description_th, 'ตู้คอนเทนเนอร์ 40HC บรรจุได้ 600–800 m² โครงการ 5,000 m² จึงใช้เจ็ดถึงแปดตู้ ไม่ต้องส่งแบบสินค้าเทกอง', 'ขอแผนบรรจุตู้ตามขนาดแผง วิธีบรรจุ และการรวมเสาในรายการจัดส่ง'),
  specifications_en = json_remove(specifications_en, '$.loadingQty'),
  specifications_zh = json_remove(specifications_zh, '$.loadingQty'),
  specifications_vi = json_remove(specifications_vi, '$.loadingQty'),
  specifications_th = json_remove(specifications_th, '$.loadingQty'),
  faq_en = replace(faq_en, 'MOQ 100 m², which is a 100 m run at 3 m high. Lead time 10–20 days from deposit, 20–30 days for custom colours or non-standard heights. One 40HQ holds about 520 m², so a 1 km run is roughly two containers.', 'A 1 km run at 3 m high has a nominal barrier area of 3,000 m². The container count depends on panel dimensions, pallet layout and whether posts and hardware ship together. Ask for a project loading plan.'),
  faq_zh = replace(faq_zh, '起订 100 m²，也就是 3 米高、100 米长一段。交期自定金起 10–20 天；定制颜色或非标高度 20–30 天。一个 40HQ 装约 520 m²，1 公里大约两个柜。', '长度 1 公里、高度 3 米的屏障，名义面积为 3,000 平方米。柜数取决于面板尺寸、托盘排布，以及立柱和配件是否同批运输，请按项目确认装柜方案。'),
  faq_vi = replace(faq_vi, 'MOQ 100 m², tức đoạn dài 100 m cao 3 m. Thời gian giao 10–20 ngày kể từ cọc; màu tùy chỉnh hoặc chiều cao phi tiêu chuẩn 20–30 ngày. Một 40HQ chứa khoảng 520 m², nên 1 km cần khoảng hai container.', 'Một tuyến dài 1 km và cao 3 m có diện tích danh nghĩa 3.000 m². Số container phụ thuộc vào kích thước tấm, cách xếp pallet và việc có gửi cùng trụ và phụ kiện hay không. Hãy yêu cầu phương án xếp hàng theo dự án.'),
  faq_th = replace(faq_th, 'MOQ 100 ตร.ม. เท่ากับแนวยาว 100 ม. สูง 3 ม. ระยะเวลาผลิต 10–20 วันนับจากมัดจำ สีพิเศษหรือความสูงนอกมาตรฐาน 20–30 วัน ตู้ 40HQ บรรทุกได้ราว 520 ตร.ม. แนว 1 กม. ใช้ประมาณสองตู้', 'แนวยาว 1 กม. สูง 3 ม. มีพื้นที่ตามแบบ 3,000 ตร.ม. จำนวนตู้ขึ้นอยู่กับขนาดแผง การจัดพาเลต และการจัดส่งเสากับอุปกรณ์ร่วมกัน โปรดขอแผนบรรจุเฉพาะโครงการ'),
  seo_description_en = replace(seo_description_en, '520 m² per 40HQ, ', ''),
  seo_description_zh = replace(seo_description_zh, '40HQ 装 600–800 m²，', ''),
  seo_description_vi = replace(seo_description_vi, '600–800 m² mỗi container 40HC, FOB Thiên Tân.', 'FOB Thiên Tân.'),
  seo_description_th = replace(seo_description_th, ' บรรจุ 600–800 m² ต่อ 40HQ, FOB เทียนจิน', ' เสนอราคา FOB เทียนจิน'),
  updated_at = CURRENT_TIMESTAMP
WHERE slug = 'highway-noise-barrier-3m'
  AND (instr(faq_en, 'roughly two containers') > 0 OR instr(description_en, '600–800 m² fits') > 0 OR json_extract(specifications_en, '$.loadingQty') = '~520 m² / 40HQ');

UPDATE site_config SET value_vi = substr(value_vi, 1, length(value_vi)-7), updated_at = CURRENT_TIMESTAMP
WHERE key IN ('seo.service.title_en','seo.blog.title_en') AND value_vi LIKE '% | Angu' AND length(value_vi) > 60;
UPDATE site_config SET value_th = substr(value_th, 1, length(value_th)-7), updated_at = CURRENT_TIMESTAMP
WHERE key = 'seo.blog.title_en' AND value_th LIKE '% | Angu' AND length(value_th) > 60;
UPDATE blog_posts SET seo_title_en = 'Chain Link Fence Specifications: Gauge, Mesh, Coating', updated_at = CURRENT_TIMESTAMP
WHERE slug = 'chain-link-fence-specification-guide' AND seo_title_en IS NOT 'Chain Link Fence Specifications: Gauge, Mesh, Coating';
UPDATE blog_posts SET seo_title_th = 'ราคากำแพงกันเสียง: ค่าแผงและค่าติดตั้งคิดอย่างไร?', updated_at = CURRENT_TIMESTAMP
WHERE slug = 'noise-barrier-cost-per-square-meter' AND seo_title_th IS NOT 'ราคากำแพงกันเสียง: ค่าแผงและค่าติดตั้งคิดอย่างไร?';
UPDATE blog_posts SET seo_title_en = CASE slug
  WHEN 'noise-barrier-cost-per-square-meter' THEN 'What Does a Noise Barrier Cost per Square Metre?'
  WHEN 'galvanized-vs-pvc-vs-galfan-wire-coating' THEN 'Galvanized, PVC or Galfan: Which Wire Coating Fits?'
  WHEN 'noise-barrier-insertion-loss-design' THEN 'How Do Noise Barriers Work? Insertion Loss Explained'
END, updated_at = CURRENT_TIMESTAMP
WHERE slug IN ('noise-barrier-cost-per-square-meter','galvanized-vs-pvc-vs-galfan-wire-coating','noise-barrier-insertion-loss-design')
  AND seo_title_en IS NOT CASE slug
    WHEN 'noise-barrier-cost-per-square-meter' THEN 'What Does a Noise Barrier Cost per Square Metre?'
    WHEN 'galvanized-vs-pvc-vs-galfan-wire-coating' THEN 'Galvanized, PVC or Galfan: Which Wire Coating Fits?'
    WHEN 'noise-barrier-insertion-loss-design' THEN 'How Do Noise Barriers Work? Insertion Loss Explained' END;
COMMIT;
