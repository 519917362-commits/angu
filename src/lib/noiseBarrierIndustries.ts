export const industrySlugs = ['highway', 'railway', 'construction', 'industrial'] as const;
export type Industry = (typeof industrySlugs)[number];
type Language = 'en' | 'zh' | 'vi' | 'th';
type Copy = { title: string; intro: string; design: string; brief: string };

export const industryProducts: Record<Industry, readonly string[]> = {
  highway: ['highway-noise-barrier-3m', 'metal-bent-curved-noise-barrier', 'bridge-noise-barrier'],
  railway: ['rail-transit-noise-barrier', 'transparent-acrylic-glass-noise-barrier'],
  construction: ['metal-upright-noise-barrier', 'equipment-noise-barrier-2.5m'],
  industrial: ['equipment-noise-barrier-2.5m', 'factory-noise-barrier-4m', 'fully-enclosed-noise-barrier'],
};

const copy: Record<Language, Record<Industry, Copy>> = {
  en: {
    highway: {title: 'Highway Noise Barrier Panels', intro: 'Compare panels for road corridors, embankments and viaducts. Start with receptor locations and the road cross-section, not panel price alone.', design: 'An absorptive traffic-facing surface can reduce reflections across the roadway. Select transparent sections where sight lines matter. On bridges, confirm deck loads, post fixings and movement joints before reusing an at-grade detail.', brief: 'Send the road alignment, shoulder or deck detail, receiver heights, target noise limit and any gaps needed for drainage or maintenance.'},
    railway: {title: 'Rail and Metro Noise Barriers', intro: 'Compare rail barrier panels for at-grade and elevated corridors. Use the track layout and nearby receiver positions to define the required coverage.', design: 'Locate the dominant sources and check the clearance envelope before setting panel height. Check dynamic loads, maintenance access and inspection clearances separately from acoustic ratings. Transparent sections may help where the operator needs clear sight lines.', brief: 'Share track cross-sections, the operator’s clearance rules, structural fixing details and the required measurement locations.'},
    construction: {title: 'Construction Site Noise Barriers', intro: 'Explore fixed panels for construction perimeters and stationary plant. These are fixed modular systems, not portable or inflatable screens.', design: 'Map noisy operations by phase and check which sources stay in one place. A screen close to a stationary source can break the line of sight, but delivery gates and gaps at the base may limit performance. Confirm that the proposed support survives site wind and ground conditions.', brief: 'Share the site boundary, work phases, plant positions, access openings and the noise limits at nearby receivers.'},
    industrial: {title: 'Factory and Equipment Noise Barriers', intro: 'Compare machine-side screens, factory boundary walls and enclosed systems. Start by separating the dominant noise sources from the areas that need protection.', design: 'A local screen may suit one machine; a perimeter wall can separate several sources from nearby receivers. For enclosed systems, resolve ventilation, heat rejection, cable or duct penetrations and maintenance access before sizing the panels.', brief: 'Send the machine layout, operating schedule, measured noise by source, receptor positions and constraints on cooling and service access.'},
  },
  zh: {
    highway: {title: '公路声屏障面板选型', intro: '比较适用于道路、路堤和高架的声屏障面板。先看道路横断面和受声点位置，再比较每平方米价格。', design: '迎车面吸声层有助于减少反射；有视距要求的位置再考虑透明段。桥梁段应单独核对桥面荷载、立柱连接及伸缩缝，不能直接套用路基段做法。', brief: '询价请提供道路走向、路肩或桥面详图、受声点高度、噪声限值及排水或检修开口。'},
    railway: {title: '铁路与地铁声屏障选型', intro: '比较地面和高架轨道声屏障。根据轨道布置和邻近受声点确定需防护的范围。', design: '先定位主要声源，并确认车辆限界，再选择屏障高度。动荷载、检修通道和检查净空需与声学指标分别核实；需要保持视线时再考虑透明段。', brief: '询价请提供轨道断面、运营方限界要求、结构连接详图与测点位置。'},
    construction: {title: '施工场地固定式声屏障', intro: '比较施工围界与固定设备用面板。本页是固定式模块，不是移动或充气隔音设施。', design: '按施工阶段识别持续位于同一位置的设备。靠近固定声源布置屏障可遮断直达路径，但出入口和底部缝隙会影响效果。基础和支撑须按现场地面条件与风荷载确认。', brief: '询价请提供施工边界、施工阶段、设备位置、通行开口和邻近受声点限值。'},
    industrial: {title: '工厂与设备声屏障选型', intro: '比较设备侧屏障、厂界隔音墙和全封闭系统。先确定主要声源，再确认需要保护的厂内外区域。', design: '单台设备可考虑局部遮挡，多声源可比较厂界屏障。若采用全封闭方案，须在确定面板尺寸前明确通风散热、管线穿孔和检修通道。', brief: '询价请提供设备布置、运行时间、声源实测数据、受声点以及散热和检修约束。'},
  },
  vi: {
    highway: {title: 'Tấm chắn ồn đường cao tốc', intro: 'So sánh tấm chắn ồn cho đường bộ, nền đắp và cầu cạn. Trước khi xem đơn giá, xác định mặt cắt đường và vị trí cần bảo vệ.', design: 'Mặt hút âm hướng về dòng xe giúp hạn chế phản xạ. Dùng đoạn trong suốt khi cần giữ tầm nhìn. Trên cầu, kiểm tra tải trọng, liên kết chân trụ và khe co giãn trước khi dùng lại chi tiết trên nền đất.', brief: 'Gửi bình đồ tuyến, chi tiết lề hoặc mặt cầu, cao độ điểm thu, giới hạn tiếng ồn và các lỗ mở để thoát nước hoặc bảo trì.'},
    railway: {title: 'Tấm chắn ồn đường sắt và metro', intro: 'So sánh tấm chắn cho tuyến trên mặt đất hoặc trên cao. Dùng bố trí đường ray và vị trí điểm thu để xác định phạm vi che chắn.', design: 'Xác định nguồn ồn chính và khoảng giới hạn an toàn trước khi chọn chiều cao. Kiểm tra tải động, lối bảo trì và khoảng trống kiểm tra độc lập với chỉ tiêu âm học.', brief: 'Gửi mặt cắt đường ray, yêu cầu khoảng trống của đơn vị vận hành, chi tiết liên kết và vị trí đo.'},
    construction: {title: 'Tấm chắn ồn cố định cho công trường', intro: 'So sánh các tấm lắp cố định cho ranh công trường và thiết bị đứng yên; đây không phải vách di động hoặc bơm hơi.', design: 'Xác định nguồn ồn theo giai đoạn thi công. Vách gần nguồn cố định có thể che đường truyền trực tiếp, nhưng cửa ra vào và khe chân vách làm giảm hiệu quả. Kiểm tra móng và giá đỡ theo nền đất và tải gió.', brief: 'Gửi ranh giới, các giai đoạn thi công, vị trí máy, lối đi và giới hạn tiếng ồn ở các điểm thu lân cận.'},
    industrial: {title: 'Tấm chắn ồn nhà máy và thiết bị', intro: 'So sánh vách cạnh máy, tường ranh nhà máy và hệ kín. Trước tiên, tách các nguồn ồn chính khỏi các khu vực cần bảo vệ.', design: 'Vách cục bộ phù hợp để xem xét cho một máy; tường ranh có thể che nhiều nguồn. Với hệ kín, xác định giải pháp thông gió, tản nhiệt, lỗ xuyên ống và lối bảo trì trước khi chốt kích thước tấm.', brief: 'Gửi sơ đồ máy, lịch vận hành, số đo tại nguồn, vị trí điểm thu và yêu cầu làm mát, bảo trì.'},
  },
  th: {
    highway: {title: 'แผงกั้นเสียงสำหรับทางหลวง', intro: 'เปรียบเทียบแผงสำหรับแนวถนน คันทาง และทางยกระดับ โดยเริ่มจากภาพตัดขวางและตำแหน่งจุดรับเสียงก่อนดูราคาแผง', design: 'ผิวดูดซับเสียงด้านการจราจรช่วยลดเสียงสะท้อน ใช้ส่วนโปร่งใสเมื่อจำเป็นต้องรักษาทัศนวิสัย สำหรับสะพานให้ตรวจน้ำหนักบนพื้นสะพาน จุดยึดเสา และรอยต่อเผื่อการเคลื่อนตัวแยกจากงานระดับดิน', brief: 'ส่งแนวถนน รายละเอียดไหล่ทางหรือพื้นสะพาน ระดับจุดรับเสียง เกณฑ์เสียง และช่องเปิดสำหรับระบายน้ำหรือบำรุงรักษา'},
    railway: {title: 'แผงกั้นเสียงสำหรับรถไฟและรถไฟฟ้า', intro: 'เปรียบเทียบแผงสำหรับทางรถไฟระดับดินและทางยกระดับ โดยใช้ผังรางและตำแหน่งผู้รับเสียงเพื่อกำหนดแนวป้องกัน', design: 'หาแหล่งเสียงหลักและตรวจขอบเขตความปลอดภัยก่อนกำหนดความสูงแผง ตรวจแรงแบบพลวัต ทางเข้าซ่อมบำรุง และระยะตรวจสอบแยกจากสมรรถนะทางเสียง', brief: 'ส่งภาพตัดขวางราง ข้อกำหนดระยะปลอดภัยของผู้เดินรถ รายละเอียดจุดยึด และจุดวัดเสียง'},
    construction: {title: 'แผงกั้นเสียงติดตั้งประจำสำหรับงานก่อสร้าง', intro: 'เปรียบเทียบแผงติดตั้งประจำรอบพื้นที่ก่อสร้างและเครื่องจักรที่อยู่กับที่ ไม่ใช่แผงเคลื่อนย้ายหรือแบบเป่าลม', design: 'ระบุแหล่งเสียงตามช่วงงาน แผงใกล้เครื่องจักรช่วยบังทางเสียงตรง แต่ประตูและช่องใต้แผงมีผลต่อประสิทธิภาพ ตรวจฐานรองรับตามสภาพดินและแรงลม', brief: 'ส่งผังพื้นที่ก่อสร้าง ลำดับงาน ตำแหน่งเครื่องจักร ช่องทางเข้าออก และเกณฑ์เสียงที่จุดรับใกล้เคียง'},
    industrial: {title: 'แผงกั้นเสียงสำหรับโรงงานและเครื่องจักร', intro: 'เปรียบเทียบแผงข้างเครื่องจักร กำแพงเขตโรงงาน และระบบปิดล้อม โดยแยกแหล่งเสียงหลักออกจากบริเวณที่ต้องการป้องกัน', design: 'อาจใช้แผงเฉพาะจุดกับเครื่องเดียว หรือกำแพงเขตสำหรับหลายแหล่งเสียง หากใช้ระบบปิดล้อม ให้กำหนดการระบายอากาศ ความร้อน ช่องเดินท่อ และทางซ่อมบำรุงก่อนเลือกขนาดแผง', brief: 'ส่งผังเครื่องจักร ตารางเดินเครื่อง ผลวัดเสียง ตำแหน่งจุดรับ และข้อจำกัดด้านการระบายความร้อนและซ่อมบำรุง'},
  },
};

export function industryCopy(locale: string, industry: Industry): Copy {
  return (copy[locale as Language] || copy.en)[industry];
}
