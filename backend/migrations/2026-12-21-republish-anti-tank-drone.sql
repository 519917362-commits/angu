-- 防坦克网 / 防无人机网 重新上架（2026-12-21）
-- 历史数据（价格/MOQ/交期/单位/规格）按原值恢复；
-- vi/th 长描述与 seo 文案由本轮重写为整段真翻译（原草稿为英文骨架+词替换伪翻译）；
-- zh 防坦克网「立柱系统：丝径 76mm」误标按 specifications_en（Post System Ø76mm）修正；
-- 图片自 git 历史 blob dece81b 恢复为 DB 引用文件名，image_alts 按实际画面填写。
-- sqlite3 3.26 兼容；FAQ 维持 []（下架前亦为空）。
BEGIN IMMEDIATE;

UPDATE products SET
  description_zh = replace(description_zh, '立柱系统：<strong>丝径 76mm</strong> × 3.5mm热镀锌钢管+混凝土基础', '立柱系统：<strong>Ø76mm</strong> × 3.5mm热镀锌钢管+混凝土基础'),
  updated_at = '2026-12-21 09:00:00'
WHERE slug = 'anti-tank-wire-mesh-4mm' AND instr(description_zh, '立柱系统：<strong>丝径 76mm</strong> × 3.5mm热镀锌钢管+混凝土基础') > 0;

UPDATE products SET
  status = 'published',
  name_vi = 'Lưới thép chống tăng 4.0mm mạ kẽm nhúng nóng hạng nặng',
  name_th = 'ตาข่ายลวดกันรถถัง 4.0mm ชุบสังกะสีแบบจุ่มร้อน',
  seo_title_en = 'Anti-Tank Wire Mesh 4.0mm Heavy-Duty Galvanized',
  seo_title_zh = '防坦克网 4.0mm 重型热镀锌防御网',
  seo_title_vi = 'Lưới thép chống tăng 4.0mm mạ kẽm hạng nặng',
  seo_title_th = 'ตาข่ายลวดกันรถถัง 4.0mm ชุบสังกะสี',
  seo_description_vi = 'Lưới thép chống tăng 4.0mm cho căn cứ quân đội và hạ tầng trọng yếu. Chặn xe thiết giáp bánh xích và bánh lốp. ISO 9001, xuất khẩu 30+ quốc gia.',
  seo_description_th = 'ตาข่ายลวดกันรถถัง 4.0mm สำหรับฐานทัพและโครงสร้างพื้นฐานสำคัญ สกัดกั้นรถหุ้มเกราะทั้งสายพานและล้อยาง ISO 9001',
  description_vi = 'Lưới thép chống tăng Angu là rào chắn phòng thủ hạng nặng cho căn cứ quân đội, vành đai biên giới và hạ tầng trọng yếu. Lưới làm từ sợi thép các bon 4.0mm, mạ kẽm nhúng nóng (lớp mạ <strong>≥120g/m²</strong>), có khả năng chặn xe thiết giáp bánh xích và bánh lốp.

## Đặc điểm
- **Sợi thép các bon 4.0mm**: cường độ kéo <strong>≥1770 MPa</strong>, chịu ứng suất cơ học lớn
- **Mối hàn tăng cường**: mỗi điểm giao hàn đôi và khử ứng suất, khó hỏng khi va chạm
- **Viền ba sợi**: chống tơi mép, giữ kết cấu ổn định
- **Mạ kẽm nhúng nóng**: lớp mạ <strong>≥120g/m²</strong>, vượt Class 3 của ASTM A641

## Thông số
- Đường kính sợi: 4.0mm tiêu chuẩn, 5.0mm hạng nặng
- Mắt lưới: 50mm × 50mm hoặc 75mm × 75mm
- Tấm lưới: 2.0m × 3.0m tiêu chuẩn, nhận làm theo yêu cầu
- Cột: ống thép mạ kẽm <strong>Ø76mm</strong> × 3.5mm, móng bê tông
- Bề mặt: mạ kẽm nhúng nóng, tùy chọn bọc nhựa PVC

## Ứng dụng
- Phòng thủ vành đai căn cứ quân đội
- Trạm kiểm soát biên giới
- Bảo vệ nhà máy điện, đập nước, nhà máy lọc dầu
- Khu đại sứ quán và cơ quan chính phủ
- Khu vực chặn xe xâm nhập

## Lắp đặt
Tấm lưới bắt bu lông vào cột thép nặng trên móng bê tông cốt thép (sâu tối thiểu 600mm). Bản tiêu chuẩn có phần nhô chống trèo, tùy chọn gắn thêm dây thép gai trên đỉnh.

## Đóng gói và giao hàng
- Đóng kiện bằng đai thép, 10 tấm một bó
- Container 20ft chở 200-250 tấm
- Giao hàng <strong>20-30 ngày</strong> với đơn tiêu chuẩn',
  description_th = 'ตาข่ายลวดกันรถถัง Angu เป็นแนวกั้นป้องกันงานหนักสำหรับฐานทัพ แนวชายแดน และโครงสร้างพื้นฐานสำคัญ ผลิตจากลวดเหล็กคาร์บอน 4.0mm ชุบสังกะสีแบบจุ่มร้อน (ผิวเคลือบ <strong>≥120g/m²</strong>) ใช้สกัดกั้นรถหุ้มเกราะสายพานและล้อยาง

## จุดเด่น
- **ลวดเหล็กคาร์บอน 4.0mm**: แรงดึง <strong>≥1770 MPa</strong> รับแรงกระแทกได้สูง
- **ข้อเชื่อมเสริมแรง**: ทุกจุดตัดเชื่อมสองด้านและบำบัดความเครียด ไม่ขาดง่ายเมื่อถูกชน
- **ขอบสามเส้น**: กันขอบคลาย ตัวแผงคงรูป
- **ชุบสังกะสีแบบจุ่มร้อน**: ผิวเคลือบ <strong>≥120g/m²</strong> เหนือกว่า Class 3 ของ ASTM A641

## ข้อมูลจำเพาะ
- ขนาดลวด: 4.0mm มาตรฐาน, 5.0mm งานหนัก
- ช่องตา: 50mm × 50mm หรือ 75mm × 75mm
- แผง: 2.0m × 3.0m มาตรฐาน สั่งทำตามแบบได้
- เสา: ท่อเหล็กชุบสังกะสี <strong>Ø76mm</strong> × 3.5mm ฐานคอนกรีต
- ผิว: ชุบสังกะสีแบบจุ่มร้อน เลือกหุ้ม PVC ได้

## การใช้งาน
- ป้องกันรอบฐานทัพ
- จุดตรวจชายแดน
- โรงไฟฟ้า เขื่อน โรงกลั่นน้ำมัน
- สถานทูตและหน่วยงานราชการ
- เขตกันรถบุกรุก

## การติดตั้ง
ยึดแผงด้วยสกรูกับเสาเหล็กบนฐานคอนกรีตเสริมเหล็ก ลึกไม่ต่ำกว่า 600mm แผงมาตรฐานมีส่วนยื่นกันปีน เลือกเสริมลวดหนามด้านบนได้

## การบรรจุและส่งมอบ
- มัดสายรัดบนพาเลต 10 แผงต่อมัด
- ตู้ 20ft บรรทุก 200-250 แผง
- ส่งมอบ <strong>20-30 วัน</strong> สำหรับใบสั่งซื้อมาตรฐาน',
  image_alts = '{"en":["Demountable anti-tank barrier modules with galvanized steel posts, hexagonal mesh panels and razor wire arranged on concrete bases in the factory yard"],"zh":["厂区排列的可拆卸防坦克拦障模块：镀锌钢管立柱、六边形网片与刀刺绳，立于混凝土基座上"],"vi":["模块化路障 chống tăng tháo lắp được, gồm cột thép mạ kẽm, lưới lục giác và dây thép gai đặt trên bệ bê tông trong nhà máy"],"th":["โมดูลแนวกั้นรถถังถอดได้ ในโรงงาน เสาเหล็กชุบสังกะสี แผงลวดหกเหลี่ยม และลวดหนาม วางบนฐานคอนกรีต"]}',
  updated_at = '2026-12-21 09:00:00'
WHERE slug = 'anti-tank-wire-mesh-4mm';

UPDATE products SET
  status = 'published',
  name_vi = 'Lưới thép chống drone 1.5mm inox bảo vệ trên không',
  name_th = 'ตาข่ายลวดกันโดรน 1.5mm สแตนเลส ป้องกันทางอากาศ',
  seo_title_en = 'Anti-Drone Wire Mesh 1.5mm Stainless Steel',
  seo_title_zh = '防无人机网 1.5mm 不锈钢空中防护网',
  seo_title_vi = 'Lưới thép chống drone 1.5mm inox bảo vệ trên không',
  seo_title_th = 'ตาข่ายกันโดรน 1.5mm สแตนเลส ป้องกันทางอากาศ',
  seo_description_vi = 'Lưới thép chống drone 1.5mm inox cho sân bay, căn cứ quân đội và hạ tầng trọng yếu. Mắt 30mm chặn dòng DJI Phantom và Mavic. SS304/SS316 chống ăn mòn. ISO 9001.',
  seo_description_th = 'ตาข่ายสแตนเลสกันโดรน 1.5mm สำหรับท่าอากาศยาน ฐานทัพ และสถานที่สำคัญ ช่องตา 30mm กันโดรน DJI Phantom และ Mavic ISO 9001',
  description_vi = 'Lưới thép chống drone Angu là hệ thống bảo vệ trên không cho sân bay, căn cứ quân đội, trụ sở chính phủ và các khu vực nhạy cảm. Mắt lưới và cường độ được tính toán để chặn drone thương mại và drone giải trí, đồng thời đủ nhẹ để lắp treo trên cao.

## Đặc điểm
- **Sợi inox 1.5mm (SS304/SS316)**: bền kéo cao, chống ăn mòn tốt khi để ngoài trời
- **Mắt <strong>30mm × 30mm</strong>**: chặn dòng DJI Phantom, Mavic và các drone thương mại khác, vẫn giữ trong suốt trên 85%
- **Nhẹ**: khoảng <strong>2.8 kg/m²</strong>, phù hợp làm mái che và treo mặt đứng
- **Hàn TIG**: mỗi điểm giao hàn argon chính xác, lực đồng đều toàn tấm

## Thông số
- Sợi: 1.5mm SS304 hoặc SS316
- Mắt lưới: 30mm × 30mm tiêu chuẩn, 20mm × 20mm tăng cường
- Tấm: 2.0m × 2.5m tiêu chuẩn, tối đa 3.0m × 6.0m
- Khối lượng: <strong>2.8 kg/m²</strong> với mắt 30mm
- Lực đứt mỗi sợi: ≥890 N; lực đứt tấm: <strong>≥12 kN/m</strong>

## Khả năng chặn
- DJI Phantom 4 Pro (350mm): chặn được
- DJI Mavic 3 (335mm): chặn được
- DJI Mini (213mm): chặn được
- Drone đua FPV (150-250mm): chặn được
- Drone nhỏ dưới 150mm: có thể lọt, nên chọn mắt 20mm

## Ứng dụng
- Vành đai và vùng tiếp cận sân bay
- Mái lưới trên không tại căn cứ quân đội
- Nhà giam chống drone thả hàng cấm
- Trụ sở chính phủ, sân vận động, trung tâm dữ liệu

## Lắp đặt
1. Mái che trên cao: lưới cáp giăng, tấm căng lực
2. Treo mặt đứng: bám kết cấu sẵn hoặc khung thép riêng
3. Hàng rào độc lập: cột và tấm chặn drone bay thấp

## Đóng gói và giao hàng
- Cuộn bọc phim bảo vệ, đóng kiện gỗ
- Container 20ft chở 800-1000 m²
- Giao hàng <strong>15-25 ngày</strong> với đơn tiêu chuẩn',
  description_th = 'ตาข่ายลวดกันโดรน Angu เป็นระบบป้องกันทางอากาศสำหรับท่าอากาศยาน ฐานทัพ อาคารราชการ และสถานที่สำคัญต่างๆ ขนาดช่องตาและความแข็งแรงคำนวณมาเพื่อกั้นโดรน พาณิชย์ และโดรนเล่น ขณะเดียวกันก็น้ำหนักเบาพอสำหรับติดตั้งเหนือศีรษะ

## จุดเด่น
- **ลวดสแตนเลส 1.5mm (SS304/SS316)**: แรงดึงสูง ทนทานการกัดกร่อน เหมาะสำหรับใช้งานกลางแจ้ง
- **ช่องตา <strong>30mm × 30mm</strong>**: กั้นโดรน DJI Phantom Mavic และโดรนพาณิชย์รุ่นใกล้เคียง คงความโปร่งสายตาเกิน 85%
- **น้ำหนักเบา**: ประมาณ <strong>2.8 kg/m²</strong> ติดตั้งเป็นหลังคาตาข่ายและผนังได้
- **ข้อเชื่อม TIG**: ทุกจุดตัดเชื่อมอาร์กอนอย่างแม่นยำ แรงสม่ำเสมอทั่วแผง

## ข้อมูลจำเพาะ
- ลวด: 1.5mm SS304 หรือ SS316
- ช่องตา: 30mm × 30mm มาตรฐาน, 20mm × 20mm เสริมแรง
- แผง: 2.0m × 2.5m มาตรฐาน สูงสุด 3.0m × 6.0m
- น้ำหนัก: <strong>2.8 kg/m²</strong> ที่ช่องตา 30mm
- แรงขาดต่อเส้น ≥890 N; แรงขาดของแผง <strong>≥12 kN/m</strong>

## สมรรถนะกั้นโดรน
- DJI Phantom 4 Pro (350mm): กั้นได้
- DJI Mavic 3 (335mm): กั้นได้
- DJI Mini (213mm): กั้นได้
- โดรนแข่ง FPV (150-250mm): กั้นได้
- โดรนขนาดเล็กกว่า 150mm: อาจลอดได้ เลือกช่องตา 20mm

## การใช้งาน
- แนวรอบและโซนเข้าร่อนของท่าอากาศยาน
- หลังคาตาข่ายกั้นโดรนในฐานทัพ
- เรือนจำกันโดรนส่งสินค้าผิดกฎหมาย
- อาคารราชการ สนามกีฬา และศูนย์ข้อมูล

## ทางเลือกติดตั้ง
1. หลังคาเหนือศีรษะ: ตาข่ายขึงลวดสลิงแรงตึง
2. ติดผนังด้านข้าง: ยึดโครงสร่างเดิมหรือโครงเหล็กเฉพาะ
3. รั้วตั้งอิสระ: ระบบเสาและแผงกั้นโดรนบินต่ำ

## การบรรจุและส่งมอบ
- ม้วนในฟิล์มป้องกัน บรรจุหีบไม้
- ตู้ 20ft บรรทุก 800-1000 m²
- ส่งมอบ <strong>15-25 วัน</strong> สำหรับใบสั่งซื้อมาตรฐาน',
  image_alts = '{"en":["Overhead stainless steel anti-drone net tensioned between steel posts above a road, blocking low-altitude drone approach"],"zh":["架设于道路上方的不锈钢防无人机网，两侧钢立柱张拉，拦阻低空无人机接近"],"vi":["Lưới inox chống drone căng phía trên tuyến đường giữa hai hàng cột thép, chặn drone bay thấp"],"th":["ตาข่ายกั้นโดรนสแตนเลสขึงเหนือถนนระหว่างเสาเหล็กสองแถว กันโดรนเข้าใกล้ระดับต่ำ"]}',
  updated_at = '2026-12-21 09:00:00'
WHERE slug = 'anti-drone-wire-mesh-1-5mm';
COMMIT;
