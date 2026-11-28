-- 2026-11-28 舞台护栏关键词补强（四语）
-- 1) 首段补 crowd control barrier / aluminum stage barrier（GSC: aluminum stage barrier 21 位、supplier 30 位、manufacturer 40 位）
-- 2) FAQ 第 6 位插入「工厂还是贸易公司」，正面承接 supplier / manufacturer 意图
-- 3) meta description 从 172 字符收到 155–160，价格与 MOQ 不再被 SERP 截断
-- 4) 「## Ordering / 订购说明」改成更具体的标题，同时消除与侧栏 Ordering 区块的重复 H2
BEGIN;
UPDATE products SET
  description_en='One barrier family, two materials. The steel panel is a crowd control barrier for the front-of-stage pit at an outdoor festival; the aluminum stage barrier divides a theatre foyer, a trade-show aisle or a VIP area where the crew has two hours to set up and nothing to lift with. Both are built on the same hook geometry, so steel and aluminum panels join into one continuous line.

## Steel version — 1.1 × 2.0 m, 300 kg/m

- 40 × 40 × 2.0 mm steel square tube frame, 1.5 mm perforated steel face
- 300 kg/m horizontal crowd load; the hook-and-loop interlock passes force along the whole run, so a line shares the push instead of one panel taking it
- 40 mm round top rail and a 200 mm back step at 500 mm height — the step keeps the front row off the panel and gives stewards a foothold
- ~25 kg per panel, folding steel feet 400 × 100 mm with rubber pads
- Powder-coated black over a galvanized layer: two coats, so a scratch does not become a rust line

## Aluminum version — 1.2 × 1.0 m, 150 kg/m

- 6061-T6 aluminum tube frame, 2.0 mm aluminum sheet face
- 150 kg/m crowd load, sized for indoor audiences and controlled-access areas
- ~10 kg per panel: one person carries and positions it, no trolley needed
- Anodized silver, no paint to chip, and it will not mark timber, tile or carpet floors
- Folds flat, 10 panels in a 0.5 m stack

## Which version for which job

| | Steel 1.1 × 2.0 m | Aluminum 1.2 × 1.0 m |
|---|---|---|
| Best for | Outdoor festivals, stadium pits, long runs | Theatres, exhibition halls, hotels, VIP areas |
| Crowd load | 300 kg/m | 150 kg/m |
| Weight per panel | ~25 kg | ~10 kg |
| Panel size | 1.1 m high × 2.0 m wide | 1.2 m high × 1.0 m wide |
| Finish | Powder-coated black over galvanized | Anodized silver |
| Feet | Folding steel, 400 × 100 mm + rubber | Folding, rubber-padded |
| Stacking | 10 high | 10 high |
| Price from | USD 35 per panel | USD 65 per panel |
| Lead time | 7–12 days | 10–15 days |
| 40HQ load | ~430 panels | ~1,000–1,600 panels |

The hook is the same on both versions, so a site can run steel at the stage front and aluminum at the perimeter and still close the line.

## MOQ, finishes and lead time

MOQ is 50 panels of each version, and one container can mix both. Steel ships powder-coated black as standard; other colours are made to order. Aluminum ships anodized silver, with custom anodizing quoted per project.',
  short_description_en='One barrier family, two materials: a 1.1 × 2.0 m steel crowd control panel rated 300 kg/m for outdoor stages and festival pits, and a 1.2 × 1.0 m aluminum panel at ~10 kg for indoor venues that load in and out every week. The hook is identical on both, so steel and aluminum panels join into one continuous line.',
  seo_description_en='Aluminum stage barrier 1.2 × 1.0 m at ~10 kg, steel crowd control barrier 1.1 × 2.0 m at 300 kg/m. Same hook, one line. From $35, MOQ 50, 7–15 days.',
  faq_en='[{"q":"Steel or aluminum — which version fits my event?","a":"Steel for the front of an outdoor stage: 1.1 m high, 2.0 m wide, 300 kg/m crowd load, ~25 kg per panel. Aluminum for indoor venues and controlled access: 1.2 m high, 1.0 m wide, 150 kg/m, ~10 kg so one person sets a panel. If the barrier goes into a theatre, an exhibition hall or a hotel ballroom every week, take aluminum; if it faces a festival pit, take steel."},{"q":"Can steel and aluminum panels be connected in the same line?","a":"Yes. Both use the same hook geometry, so a run can start with steel at the stage front and switch to aluminum at the perimeter. Keep steel where the crowd pushes hardest; aluminum is for sections under lighter load."},{"q":"What does the crowd load rating mean?","a":"It is the horizontal load a panel is designed to take from a crowd, in kg per metre of barrier run. Steel is rated 300 kg/m, aluminum 150 kg/m. The interlock transfers force along the line, so the rating applies to a connected run, not to one panel standing alone."},{"q":"What is the MOQ and the price?","a":"MOQ is 50 panels of each version. The 1.1 × 2.0 m steel panel lists at USD 35 and the 1.2 × 1.0 m aluminum panel at USD 65, FOB Tianjin. One container can mix both versions."},{"q":"How long is production and how much fits a container?","a":"7–12 days for the steel panel, 10–15 days for aluminum. A 40HQ takes about 430 steel panels, or 1,000–1,600 aluminum panels, stacked 10 high and steel strapped."},{"q":"Do you manufacture the panels yourselves?","a":"Yes. We are a manufacturer, not a trading company: the panels are built in our 10,000 m² factory in Anping, Hebei, and ship direct, so there is no middleman margin. Both versions are made in the same plant, which is why the hook geometry matches and steel and aluminum can travel in one container. As a direct supplier we work with event rental companies, staging contractors and venue fit-out firms in 30+ countries."},{"q":"What test data and certification come with the panels?","a":"The factory holds ISO 9001:2015, and each batch ships with a mill certificate stating tube wall thickness, sheet thickness and coating or anodic film. Third-party inspection (SGS, BV) can be arranged before shipment. There is no harmonised CE standard for event barriers, so we do not claim one."},{"q":"Can I get a sample or a finish swatch?","a":"Yes — a 300 × 300 mm panel sample and a colour swatch, with freight at your cost. A full panel sample can be arranged for projects that need to load-test or show the client before ordering."},{"q":"How do I get a quote?","a":"Tell us indoor or outdoor, how many panels of each version, the height you need, colour and destination port. We reply within 24 hours with an FOB or CIF quotation."}]',
  description_zh='同一款护栏两种材质。钢制款是户外音乐节舞台前排的人群控制护栏；铝制舞台护栏隔开剧院前厅、展会通道或 VIP 区——那种场地只给两小时搭建、也没有叉车可以用。两者按同一套钩型设计，钢制与铝制能接成一条连续的线。

## 钢制款 — 1.1 × 2.0 m，承压 300 kg/m

- 40 × 40 × 2.0 mm 钢方管框架，1.5 mm 穿孔钢板面板
- 水平人群推力 300 kg/m；钩环式互锁把力沿整排传递，一排护栏共同受力，而不是某一片单独顶住
- 40 mm 圆管顶部横梁，500 mm 高处 200 mm 后退台阶——台阶让前排观众不贴身挤压，也给安保人员留落脚点
- 单片约 25 kg，折叠钢制支脚 400 × 100 mm，配橡胶垫
- 镀锌底层加静电喷涂黑：两道防护，划伤不会直接变成锈线

## 铝制款 — 1.2 × 1.0 m，承压 150 kg/m

- 6061-T6 铝方管框架，2.0 mm 铝板面板
- 人群推力 150 kg/m，按室内观众与受控通行动线设计
- 单片约 10 kg：一个人搬得动、放得正，不需要推车
- 阳极氧化银，无漆可掉，也不会在木地板、瓷砖或地毯上留下划痕
- 折叠后平放，10 片一摞约 0.5 m

## 哪种场合用哪一款

| | 钢制 1.1 × 2.0 m | 铝制 1.2 × 1.0 m |
|---|---|---|
| 适用场景 | 户外音乐节、体育场前排、长距离围挡 | 剧院、展览馆、酒店、VIP 区 |
| 人群推力 | 300 kg/m | 150 kg/m |
| 单片重量 | 约 25 kg | 约 10 kg |
| 单片尺寸 | 高 1.1 m × 宽 2.0 m | 高 1.2 m × 宽 1.0 m |
| 表面处理 | 镀锌底层 + 静电喷涂黑 | 阳极氧化银 |
| 支脚 | 折叠钢脚 400 × 100 mm + 橡胶垫 | 折叠式，橡胶垫 |
| 堆叠 | 10 层 | 10 层 |
| 参考价 | 35 美元/片 | 65 美元/片 |
| 交期 | 7–12 天 | 10–15 天 |
| 40HQ 装柜 | 约 430 片 | 1,000–1,600 片 |

两款用的是同一个钩型，所以同一个场地可以舞台前排用钢制、外围用铝制，护栏线照样能连起来。

## 起订量、颜色与交期

每种材质起订 50 片，一个柜可以混装。钢制款标准色为静电喷涂黑，其他颜色需排产；铝制款标准为阳极氧化银，定制氧化颜色按项目报价。',
  short_description_zh='同一款护栏两种材质：钢制人群控制护栏 1.1 × 2.0 m 单片承压 300 kg/m，用于户外舞台与音乐节前排；铝制 1.2 × 1.0 m 单片约 10 kg，用于每周都要搭拆的室内场馆。两者钩型相同，钢制与铝制可以接成一条连续的护栏线。',
  seo_description_zh='铝制舞台护栏 1.2×1.0m 仅 10kg；钢制人群控制护栏 1.1×2.0m 承压 300kg/m，钩型相同可接成一条线。35 美元/片起，50 片起订。',
  faq_zh='[{"q":"钢制还是铝制，我的活动该选哪款？","a":"户外舞台前排选钢制：高 1.1 m、宽 2.0 m、承压 300 kg/m、单片约 25 kg。室内场馆与受控通行区选铝制：高 1.2 m、宽 1.0 m、承压 150 kg/m、单片约 10 kg，一个人就能摆好。如果护栏每周都要进剧院、展览馆或酒店宴会厅，选铝制；如果要顶音乐节前排，选钢制。"},{"q":"钢制和铝制能接在同一排吗？","a":"可以。两者钩型相同，一条护栏线可以从舞台前排的钢制段过渡到外围的铝制段。人群推力最大的位置留给钢制，铝制用在受力较轻的区段。"},{"q":"承压数值到底指什么？","a":"指单片护栏按延米设计承受的人群水平推力，单位 kg/m。钢制 300 kg/m，铝制 150 kg/m。互锁会把力沿整排传递，所以这个数值针对的是连成排的护栏，不是单片独立站立的状态。"},{"q":"起订量和价格是多少？","a":"每种材质起订 50 片。1.1 × 2.0 m 钢制单片挂牌价 35 美元，1.2 × 1.0 m 铝制单片 65 美元，天津港交货。一个柜可以混装两种。"},{"q":"交期多久？一个柜装多少？","a":"钢制 7–12 天，铝制 10–15 天。40HQ 约装钢制 430 片，或铝制 1,000–1,600 片，10 片一摞、钢带捆扎。"},{"q":"你们是工厂还是贸易公司？","a":"我们是工厂，不是贸易公司。护栏在河北安平 10,000 ㎡ 自有工厂生产，直接出货，没有中间商差价。两种材质在同一厂区生产，钩型完全一致，钢制与铝制可以混装在一个柜里。作为活动护栏的直接供应商，我们为 30 多个国家的活动租赁公司、舞台搭建商和场馆装修商供货。"},{"q":"随货提供哪些检测数据和认证？","a":"工厂持 ISO 9001:2015，每批随货提供材质单，写明方管壁厚、板材厚度与镀层或氧化膜参数；出货前可安排 SGS、BV 等第三方验货。活动护栏没有统一的 CE 标准，我们不虚构这类认证。"},{"q":"能寄样品或色卡吗？","a":"可以寄 300 × 300 mm 面板样件与色卡，运费由买方承担。需要做承压测试或给客户看实物的项目，可单独安排整片样件。"},{"q":"怎么询价？","a":"告知室内还是户外、两种材质各要多少片、需要的高度、颜色与目的港，我们 24 小时内回复 FOB 或 CIF 报价。"}]',
  description_vi='Cùng một dòng rào chắn, hai vật liệu. Tấm thép là rào chắn đám đông cho khu vực trước sân khấu tại lễ hội ngoài trời; tấm nhôm là rào chắn sân khấu chia lối sảnh nhà hát, lối đi triển lãm hoặc khu VIP — nơi đội ngũ chỉ có hai giờ lắp dựng và không có xe nâng. Cả hai dùng chung một dạng móc, nên tấm thép và nhôm nối thành một hàng liên tục.

## Bản thép — 1.1 × 2.0 m, 300 kg/m

- Khung ống vuông thép 40 × 40 × 2.0 mm, mặt tấm thép đục lỗ 1.5 mm
- Chịu tải ngang 300 kg/m; khóa móc truyền lực dọc cả hàng, nên cả hàng cùng chịu lực thay vì một tấm đơn lẻ
- Ray tròn 40 mm phía trên và bậc lùi 200 mm ở độ cao 500 mm — bậc giữ hàng ghế đầu không ép sát và tạo chỗ đứng cho nhân viên an ninh
- ~25 kg/tấm, chân thép gập 400 × 100 mm có đệm cao su
- Sơn tĩnh điện đen trên lớp mạ kẽm: hai lớp bảo vệ, vết xước không thành vệt gỉ

## Bản nhôm — 1.2 × 1.0 m, 150 kg/m

- Khung ống nhôm 6061-T6, mặt nhôm tấm 2.0 mm
- Chịu tải 150 kg/m, thiết kế cho khán giả trong nhà và khu vực kiểm soát ra vào
- ~10 kg/tấm: một người bê và đặt được, không cần xe đẩy
- Nhôm anod hóa màu bạc, không có sơn để bong, không làm xước sàn gỗ, gạch hay thảm
- Gập phẳng, 10 tấm xếp cao khoảng 0.5 m

## Chọn bản nào cho công việc nào

| | Thép 1.1 × 2.0 m | Nhôm 1.2 × 1.0 m |
|---|---|---|
| Phù hợp nhất | Lễ hội ngoài trời, sân vận động, hàng dài | Nhà hát, trung tâm triển lãm, khách sạn, khu VIP |
| Tải trọng đám đông | 300 kg/m | 150 kg/m |
| Trọng lượng mỗi tấm | ~25 kg | ~10 kg |
| Kích thước tấm | Cao 1.1 m × rộng 2.0 m | Cao 1.2 m × rộng 1.0 m |
| Hoàn thiện | Sơn tĩnh điện đen trên lớp mạ kẽm | Anod hóa bạc |
| Chân đế | Thép gập 400 × 100 mm + đệm cao su | Gập được, đệm cao su |
| Xếp chồng | 10 tầng | 10 tầng |
| Giá tham khảo | 35 USD/tấm | 65 USD/tấm |
| Thời gian giao | 7–12 ngày | 10–15 ngày |
| Xếp 40HQ | ~430 tấm | 1.000–1.600 tấm |

Hai bản dùng chung một dạng móc, nên một công trường có thể dùng thép ở trước sân khấu và nhôm ở vòng ngoài mà vẫn nối liền hàng rào.

## MOQ, màu sắc và thời gian giao hàng

MOQ 50 tấm cho mỗi bản, một container có thể đóng lẫn cả hai. Bản thép xuất xưởng sơn tĩnh điện đen theo tiêu chuẩn, màu khác làm theo đơn. Bản nhôm xuất xưởng anod hóa bạc, màu anod tùy chỉnh báo giá theo dự án.',
  short_description_vi='Cùng một dòng rào chắn, hai vật liệu: tấm thép 1.1 × 2.0 m chịu tải 300 kg/m cho rào chắn đám đông tại sân khấu ngoài trời và lễ hội; tấm nhôm 1.2 × 1.0 m chỉ ~10 kg cho nhà hát, trung tâm hội nghị phải lắp dựng và tháo dỡ hằng tuần. Móc giống nhau trên cả hai, nên tấm thép và nhôm nối được thành một hàng liên tục.',
  seo_description_vi='Rào chắn sân khấu nhôm 1.2×1.0 m chỉ ~10 kg; rào chắn đám đông thép 1.1×2.0 m chịu 300 kg/m. Cùng một móc nối thành một hàng. Từ 35 USD/tấm, MOQ 50.',
  faq_vi='[{"q":"Thép hay nhôm — bản nào phù hợp với sự kiện của tôi?","a":"Thép cho hàng rào trước sân khấu ngoài trời: cao 1.1 m, rộng 2.0 m, chịu tải 300 kg/m, ~25 kg/tấm. Nhôm cho không gian trong nhà và khu kiểm soát ra vào: cao 1.2 m, rộng 1.0 m, 150 kg/m, ~10 kg để một người dựng được. Nếu rào vào nhà hát, trung tâm triển lãm hoặc sảnh khách sạn hằng tuần, chọn nhôm; nếu đối diện hàng rào lễ hội, chọn thép."},{"q":"Tấm thép và tấm nhôm có nối chung một hàng được không?","a":"Được. Cả hai dùng cùng dạng móc, nên một hàng có thể bắt đầu bằng thép trước sân khấu và chuyển sang nhôm ở vòng ngoài. Giữ thép ở nơi đám đông đẩy mạnh nhất; nhôm dùng cho đoạn chịu lực nhẹ hơn."},{"q":"Con số tải trọng đám đông nghĩa là gì?","a":"Đó là tải ngang một tấm được thiết kế để chịu từ đám đông, tính bằng kg trên mét dài hàng rào. Thép 300 kg/m, nhôm 150 kg/m. Khóa liên kết truyền lực dọc cả hàng, nên trị số này ứng với một hàng đã nối, không phải một tấm đứng riêng lẻ."},{"q":"MOQ và giá bao nhiêu?","a":"MOQ 50 tấm cho mỗi bản. Tấm thép 1.1 × 2.0 m giá 35 USD, tấm nhôm 1.2 × 1.0 m giá 65 USD, FOB Thiên Tân. Một container có thể đóng lẫn cả hai."},{"q":"Thời gian sản xuất và một container chứa bao nhiêu?","a":"7–12 ngày với tấm thép, 10–15 ngày với nhôm. 40HQ chứa khoảng 430 tấm thép, hoặc 1.000–1.600 tấm nhôm, xếp 10 tầng và đai thép."},{"q":"Các bạn là nhà sản xuất hay công ty thương mại?","a":"Chúng tôi là nhà sản xuất, không phải công ty thương mại. Panel được sản xuất tại nhà máy 10.000 m² của Angu ở An Bình, Hà Bắc và xuất trực tiếp, không qua trung gian. Cả hai phiên bản làm tại cùng nhà máy nên dạng móc giống hệt nhau và có thể đóng chung một container. Là nhà cung cấp trực tiếp, chúng tôi cung cấp cho công ty cho thuê thiết bị sự kiện, nhà thầu dựng sân khấu và đơn vị thi công hội trường tại hơn 30 quốc gia."},{"q":"Đi kèm những dữ liệu thử nghiệm và chứng nhận nào?","a":"Nhà máy có ISO 9001:2015, mỗi lô giao kèm chứng chỉ nhà máy ghi độ dày ống, độ dày tấm và lớp phủ hoặc màng anod. Có thể bố trí kiểm định bên thứ ba (SGS, BV) trước khi giao. Rào chắn sự kiện không có tiêu chuẩn CE hài hòa, nên chúng tôi không nhận có chứng nhận đó."},{"q":"Có mẫu hoặc bảng màu không?","a":"Có — mẫu tấm 300 × 300 mm và bảng màu, phí vận chuyển do bên mua trả. Với dự án cần thử tải hoặc cho khách xem trước khi đặt, có thể bố trí mẫu nguyên tấm."},{"q":"Làm sao để nhận báo giá?","a":"Cho biết trong nhà hay ngoài trời, số tấm mỗi bản, chiều cao cần dùng, màu và cảng đến. Chúng tôi phản hồi trong 24 giờ với báo giá FOB hoặc CIF."}]',
  description_th='รั้วกั้นตระกูลเดียวกัน สองวัสดุ แผงเหล็กเป็นรั้วกั้นฝูงชนสำหรับแนวหน้าเวทีในเทศกาลกลางแจ้ง ส่วนแผงอะลูมิเนียมเป็นรั้วกั้นเวทีใช้แบ่งโถงโรงละคร ทางเดินงานแสดงสินค้า หรือโซน VIP ที่ทีมงานมีเวลาติดตั้งสองชั่วโมงและไม่มีรถยก ทั้งสองรุ่นใช้ตะขอรูปแบบเดียวกัน จึงต่อแผงเหล็กและอะลูมิเนียมเป็นแนวเดียวได้

## รุ่นเหล็ก — 1.1 × 2.0 ม. รับ 300 กก./ม.

- โครงท่อเหล็กสี่เหลี่ยม 40 × 40 × 2.0 มม. หน้าแผงเหล็กเจาะรู 1.5 มม.
- รับแรงดันฝูงชนแนวนอน 300 กก./ม. ตะขอล็อกส่งแรงไปตลอดแนว ทั้งแถวจึงรับแรงร่วมกัน ไม่ใช่แผงใดแผงหนึ่งรับคนเดียว
- รางกลม 40 มม. ด้านบน และขั้นถอยหลัง 200 มม. ที่ความสูง 500 มม. — ขั้นนี้กันแถวหน้าไม่ให้เบียดชิดแผง และเป็นที่ยืนให้เจ้าหน้าที่
- ~25 กก./แผง ขาเหล็กพับได้ 400 × 100 มม. พร้อมแผ่นยาง
- เคลือบผงสีดำทับชั้นกัลวาไนซ์: สองชั้นป้องกัน รอยขีดข่วนจึงไม่กลายเป็นแนวยาแนวสนิม

## รุ่นอะลูมิเนียม — 1.2 × 1.0 ม. รับ 150 กก./ม.

- โครงท่ออะลูมิเนียม 6061-T6 หน้าแผงอะลูมิเนียม 2.0 มม.
- รับแรง 150 กก./ม. ออกแบบสำหรับผู้ชมในอาคารและพื้นที่ควบคุมการเข้าออก
- ~10 กก./แผง: คนเดียวยกและวางได้ ไม่ต้องใช้รถเข็น
- อะโนไดซ์สีเงิน ไม่มีสีให้ลอก และไม่ขูดพื้นไม้ กระเบื้อง หรือพรม
- พับแบน ซ้อน 10 แผงสูงประมาณ 0.5 ม.

## เลือกรุ่นไหนกับงานแบบไหน

| | เหล็ก 1.1 × 2.0 ม. | อะลูมิเนียม 1.2 × 1.0 ม. |
|---|---|---|
| เหมาะกับ | เทศกาลกลางแจ้ง อัฒจันทร์ แนวยาว | โรงละคร ศูนย์แสดงสินค้า โรงแรม โซน VIP |
| รับแรงฝูงชน | 300 กก./ม. | 150 กก./ม. |
| น้ำหนักต่อแผง | ~25 กก. | ~10 กก. |
| ขนาดแผง | สูง 1.1 ม. × กว้าง 2.0 ม. | สูง 1.2 ม. × กว้าง 1.0 ม. |
| การเคลือบผิว | เคลือบผงสีดำทับชั้นกัลวาไนซ์ | อะโนไดซ์สีเงิน |
| ขา | เหล็กพับ 400 × 100 มม. + ยาง | พับได้ รองยาง |
| การซ้อน | 10 ชั้น | 10 ชั้น |
| ราคาอ้างอิง | 35 USD/แผง | 65 USD/แผง |
| ระยะเวลาส่ง | 7–12 วัน | 10–15 วัน |
| บรรจุ 40HQ | ~430 แผง | 1,000–1,600 แผง |

ทั้งสองรุ่นใช้ตะขอเดียวกัน หน้างานหนึ่งแห่งจึงใช้เหล็กระดับหน้าเวทีและอะลูมิเนียมที่แนวรอบนอกได้ โดยยังต่อแนวรั้วถึงกัน

## MOQ สี และระยะเวลาส่งมอบ

MOQ 50 แผงต่อรุ่น หนึ่งตู้คอนเทนเนอร์บรรจุผสมทั้งสองรุ่นได้ รุ่นเหล็กส่งมาตรฐานเคลือบผงสีดำ สีอื่นผลิตตามสั่ง รุ่นอะลูมิเนียมส่งมาตรฐานอะโนไดซ์สีเงิน สีอะโนไดซ์พิเศษคิดราคาตามโครงการ',
  short_description_th='รั้วกั้นตระกูลเดียวกัน สองวัสดุ: แผงเหล็ก 1.1 × 2.0 ม. รับแรงกด 300 กก./ม. สำหรับรั้วกั้นฝูงชนกลางแจ้งและแนวหน้างานเทศกาล และแผงอะลูมิเนียม 1.2 × 1.0 ม. หนักเพียง ~10 กก. สำหรับโรงละคร ศูนย์ประชุมที่ต้องติดตั้งและถอดทุกสัปดาห์ ตะขอแบบเดียวกันทั้งสองรุ่น จึงต่อแผงเหล็กและอะลูมิเนียมเป็นแนวเดียวได้',
  seo_description_th='รั้วกั้นเวทีอะลูมิเนียม 1.2×1.0 ม. หนัก ~10 กก. รั้วกั้นฝูงชนเหล็ก 1.1×2.0 ม. รับ 300 กก./ม. ตะขอเดียวกัน ต่อแนวเดียวได้ เริ่ม 35 USD/แผง MOQ 50',
  faq_th='[{"q":"เหล็กหรืออะลูมิเนียม รุ่นไหนเหมาะกับงานของฉัน?","a":"เหล็กสำหรับแนวหน้าเวทีกลางแจ้ง: สูง 1.1 ม. กว้าง 2.0 ม. รับแรง 300 กก./ม. ~25 กก./แผง อะลูมิเนียมสำหรับพื้นที่ในอาคารและโซนควบคุมการเข้าออก: สูง 1.2 ม. กว้าง 1.0 ม. รับ 150 กก./ม. ~10 กก. คนเดียวตั้งได้ ถ้ารั้วต้องเข้าออกโรงละคร ศูนย์แสดงสินค้า หรือห้องบอลรูมทุกสัปดาห์ เลือกอะลูมิเนียม ถ้าต้องกันแนวหน้าเทศกาล เลือกเหล็ก"},{"q":"ต่อแผงเหล็กและอะลูมิเนียมในแนวเดียวกันได้ไหม?","a":"ได้ ทั้งสองใช้ตะขอรูปแบบเดียวกัน แนวรั้วจึงเริ่มด้วยเหล็กที่หน้าเวทีแล้วเปลี่ยนเป็นอะลูมิเนียมที่รอบนอกได้ ให้เหล็กอยู่จุดที่ฝูงชนดันแรงที่สุด ส่วนอะลูมิเนียมใช้กับช่วงที่รับแรงเบากว่า"},{"q":"ค่าความสามารถรับแรงฝูงชนหมายถึงอะไร?","a":"คือแรงแนวนอนที่แผงหนึ่งออกแบบให้รับจากฝูงชน หน่วยเป็น กก. ต่อเมตรของแนวกั้น เหล็กรับ 300 กก./ม. อะลูมิเนียม 150 กก./ม. ตัวล็อกส่งแรงไปตลอดแนว ค่านี้จึงใช้กับแนวที่ต่อกันแล้ว ไม่ใช่แผงเดียวตั้งลำพัง"},{"q":"MOQ และราคาเท่าไร?","a":"MOQ 50 แผงต่อรุ่น แผงเหล็ก 1.1 × 2.0 ม. ราคา 35 USD แผงอะลูมิเนียม 1.2 × 1.0 ม. ราคา 65 USD FOB เทียนจิน หนึ่งตู้บรรจุผสมทั้งสองรุ่นได้"},{"q":"ผลิตนานแค่ไหน และหนึ่งตู้บรรจุได้กี่แผง?","a":"แผงเหล็ก 7–12 วัน อะลูมิเนียม 10–15 วัน 40HQ บรรจุเหล็กได้ราว 430 แผง หรืออะลูมิเนียม 1,000–1,600 แผง ซ้อน 10 ชั้นรัดด้วยแถบเหล็ก"},{"q":"คุณเป็นผู้ผลิตหรือบริษัทการค้า?","a":"เราเป็นผู้ผลิต ไม่ใช่บริษัทการค้า แผงผลิตในโรงงาน 10,000 ตร.ม. ของ Angu ที่อานผิง มณฑลเหอเป่ย และส่งออกโดยตรง ไม่มีค่ากลาง ทั้งสองรุ่นผลิตในโรงงานเดียวกัน ตะขอจึงเหมือนกันทุกจุด และบรรจุรวมในตู้เดียวได้ ในฐานะผู้ผลิตและผู้จัดจำหน่ายโดยตรง เราจัดส่งให้บริษัทให้เช่าอุปกรณ์อีเวนต์ ผู้รับเหมาก่อสร้างเวที และบริษัทตกแต่งสถานที่ในกว่า 30 ประเทศ"},{"q":"มีข้อมูลทดสอบและใบรับรองอะไรมาด้วย?","a":"โรงงานมี ISO 9001:2015 และแต่ละล็อตส่งพร้อมใบรับรองโรงงานที่ระบุความหนาท่อ ความหนาแผ่น และชั้นเคลือบหรือฟิล์มอะโนไดซ์ สามารถจัดให้ตรวจสอบโดยบุคคลที่สาม (SGS, BV) ก่อนส่งได้ รั้วกันฝูงชนไม่มีมาตรฐาน CE แบบ harmonized เราจึงไม่กล่าวอ้างว่ามี"},{"q":"ขอตัวอย่างหรือแถบสีได้ไหม?","a":"ได้ — ตัวอย่างแผง 300 × 300 มม. พร้อมแถบสี ค่าขนส่งผู้ซื้อรับผิดชอบ โครงการที่ต้องทดสอบรับแรงหรือให้ลูกค้าดูก่อนสั่ง สามารถจัดตัวอย่างเต็มแผงได้"},{"q":"ขอใบเสนอราคาอย่างไร?","a":"แจ้งว่าใช้ในอาคารหรือกลางแจ้ง จำนวนแผงแต่ละรุ่น ความสูงที่ต้องการ สี และท่าเรือปลายทาง เราตอบกลับภายใน 24 ชั่วโมงพร้อมใบเสนอราคา FOB หรือ CIF"}]',
  updated_at=CURRENT_TIMESTAMP
WHERE slug='concert-crowd-barrier';
COMMIT;
