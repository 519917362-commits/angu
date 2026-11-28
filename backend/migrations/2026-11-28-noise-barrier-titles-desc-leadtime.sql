-- 声屏障 9 款：交期对齐 / 标题重写 / 描述纠错 / 同义词嵌入
-- 生成于 2026-11-28。文本值用 hex 字面量，避免多语种引号转义问题。

-- 1) lead_time_days 对齐页面自己的 Lead time 行（此前普遍写宽了 10 天）
-- metal-upright-noise-barrier: 10-20
UPDATE products SET lead_time_days = CAST(X'31302d3230' AS TEXT) WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT);
-- metal-bent-curved-noise-barrier: 15-25
UPDATE products SET lead_time_days = CAST(X'31352d3235' AS TEXT) WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT);
-- transparent-acrylic-glass-noise-barrier: 20-30
UPDATE products SET lead_time_days = CAST(X'32302d3330' AS TEXT) WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT);
-- fully-enclosed-noise-barrier: 30-45
UPDATE products SET lead_time_days = CAST(X'33302d3435' AS TEXT) WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT);
-- highway-noise-barrier-3m: 10-20
UPDATE products SET lead_time_days = CAST(X'31302d3230' AS TEXT) WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT);
-- equipment-noise-barrier-2.5m: 10-20
UPDATE products SET lead_time_days = CAST(X'31302d3230' AS TEXT) WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT);
-- factory-noise-barrier-4m: 15-25
UPDATE products SET lead_time_days = CAST(X'31352d3235' AS TEXT) WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT);
-- rail-transit-noise-barrier: 15-25
UPDATE products SET lead_time_days = CAST(X'31352d3235' AS TEXT) WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT);
-- bridge-noise-barrier: 20-30
UPDATE products SET lead_time_days = CAST(X'32302d3330' AS TEXT) WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT);

-- 2) 四语标题：STC 给真实数值、中文主词统一为「声屏障」、去掉直译重复词
-- [metal-upright-noise-barrier]
--   en(53): Metal Upright Noise Barrier — STC 32, NRC 0.85 | Angu
UPDATE products SET seo_title_en = CAST(X'4d6574616c2055707269676874204e6f697365204261727269657220e28094205354432033322c204e524320302e3835207c20416e6775' AS TEXT) WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT);
--   zh(29): 直立式金属声屏障 STC 32，NRC 0.85 | 安固
UPDATE products SET seo_title_zh = CAST(X'e79bb4e7ab8be5bc8fe98791e5b19ee5a3b0e5b18fe99a9c20535443203332efbc8c4e524320302e3835207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT);
--   vi(49): Tấm chắn ồn kim loại đứng STC 32, NRC 0.85 | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e206b696d206c6fe1baa16920c491e1bba96e67205354432033322c204e524320302e3835207c20416e6775' AS TEXT) WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT);
--   th(50): แผงกั้นเสียงโลหะแบบตั้งตรง STC 32, NRC 0.85 | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b982e0b8a5e0b8abe0b8b0e0b981e0b89ae0b89ae0b895e0b8b1e0b989e0b887e0b895e0b8a3e0b887205354432033322c204e524320302e3835207c20416e6775' AS TEXT) WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT);
-- [metal-bent-curved-noise-barrier]
--   en(51): Curved Metal Noise Barrier — STC 32, arc top | Angu
UPDATE products SET seo_title_en = CAST(X'437572766564204d6574616c204e6f697365204261727269657220e28094205354432033322c2061726320746f70207c20416e6775' AS TEXT) WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT);
--   zh(22): 弧形金属声屏障 STC 32，弧顶 | 安固
UPDATE products SET seo_title_zh = CAST(X'e5bca7e5bda2e98791e5b19ee5a3b0e5b18fe99a9c20535443203332efbc8ce5bca7e9a1b6207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT);
--   vi(54): Tấm chắn ồn kim loại uốn cong STC 32, đỉnh cong | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e206b696d206c6fe1baa1692075e1bb916e20636f6e67205354432033322c20c491e1bb896e6820636f6e67207c20416e6775' AS TEXT) WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT);
--   th(43): แผงกั้นเสียงโลหะโค้ง STC 32 ปลายโค้ง | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b982e0b8a5e0b8abe0b8b0e0b982e0b884e0b989e0b8872053544320333220e0b89be0b8a5e0b8b2e0b8a2e0b982e0b884e0b989e0b887207c20416e6775' AS TEXT) WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT);
-- [transparent-acrylic-glass-noise-barrier]
--   en(52): Transparent Acrylic Noise Barrier — STC 30–33 | Angu
UPDATE products SET seo_title_en = CAST(X'5472616e73706172656e7420416372796c6963204e6f697365204261727269657220e2809420535443203330e280933333207c20416e6775' AS TEXT) WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT);
--   zh(23): 透明亚克力声屏障 STC 30–33 | 安固
UPDATE products SET seo_title_zh = CAST(X'e9808fe6988ee4ba9ae5858be58a9be5a3b0e5b18fe99a9c20535443203330e280933333207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT);
--   vi(47): Tấm chắn ồn acrylic trong suốt STC 30–33 | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e20616372796c69632074726f6e67207375e1bb917420535443203330e280933333207c20416e6775' AS TEXT) WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT);
--   th(44): แผงกั้นเสียงอะคริลิกโปร่งใส STC 30–33 | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b8ade0b8b0e0b884e0b8a3e0b8b4e0b8a5e0b8b4e0b881e0b982e0b89be0b8a3e0b988e0b887e0b983e0b8aa20535443203330e280933333207c20416e6775' AS TEXT) WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT);
-- [fully-enclosed-noise-barrier]
--   en(49): Fully Enclosed Noise Barrier — 20–30 dB(A) | Angu
UPDATE products SET seo_title_en = CAST(X'46756c6c7920456e636c6f736564204e6f697365204261727269657220e28094203230e280933330206442284129207c20416e6775' AS TEXT) WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT);
--   zh(28): 全封闭声屏障 — 降噪 20–30 dB(A) | 安固
UPDATE products SET seo_title_zh = CAST(X'e585a8e5b081e997ade5a3b0e5b18fe99a9c20e2809420e9998de599aa203230e280933330206442284129207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT);
--   vi(44): Tấm chắn ồn kín hoàn toàn 20–30 dB(A) | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e206bc3ad6e20686fc3a06e20746fc3a06e203230e280933330206442284129207c20416e6775' AS TEXT) WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT);
--   th(41): แผงกั้นเสียงแบบปิดล้อม 20–30 dB(A) | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b981e0b89ae0b89ae0b89be0b8b4e0b894e0b8a5e0b989e0b8ade0b8a1203230e280933330206442284129207c20416e6775' AS TEXT) WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT);
-- [highway-noise-barrier-3m]
--   en(50): 3m Highway Noise Barrier — STC 32, NRC 0.85 | Angu
UPDATE products SET seo_title_en = CAST(X'336d2048696768776179204e6f697365204261727269657220e28094205354432033322c204e524320302e3835207c20416e6775' AS TEXT) WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT);
--   zh(28): 3米公路声屏障 STC 32，NRC 0.85 | 安固
UPDATE products SET seo_title_zh = CAST(X'33e7b1b3e585ace8b7afe5a3b0e5b18fe99a9c20535443203332efbc8c4e524320302e3835207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT);
--   vi(46): Tấm chắn ồn cao tốc 3m STC 32, NRC 0.85 | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e2063616f2074e1bb916320336d205354432033322c204e524320302e3835207c20416e6775' AS TEXT) WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT);
--   th(48): แผงกั้นเสียงทางหลวง 3 ม. STC 32, NRC 0.85 | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b897e0b8b2e0b887e0b8abe0b8a5e0b8a7e0b887203320e0b8a12e205354432033322c204e524320302e3835207c20416e6775' AS TEXT) WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT);
-- [equipment-noise-barrier-2.5m]
--   en(53): 2.5m Equipment Noise Barrier — STC 32, modular | Angu
UPDATE products SET seo_title_en = CAST(X'322e356d2045717569706d656e74204e6f697365204261727269657220e28094205354432033322c206d6f64756c6172207c20416e6775' AS TEXT) WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT);
--   zh(27): 2.5米设备声屏障 STC 32，可拆卸模块 | 安固
UPDATE products SET seo_title_zh = CAST(X'322e35e7b1b3e8aebee5a487e5a3b0e5b18fe99a9c20535443203332efbc8ce58fafe68b86e58db8e6a8a1e59d97207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT);
--   vi(47): Tấm chắn ồn thiết bị 2.5m STC 32, mô-đun | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e20746869e1babf742062e1bb8b20322e356d205354432033322c206dc3b42dc491756e207c20416e6775' AS TEXT) WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT);
--   th(56): แผงกั้นเสียงเครื่องจักร 2.5 ม. STC 32 แบบโมดูลาร์ | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b980e0b884e0b8a3e0b8b7e0b988e0b8ade0b887e0b888e0b8b1e0b881e0b8a320322e3520e0b8a12e2053544320333220e0b981e0b89ae0b89ae0b982e0b8a1e0b894e0b8b9e0b8a5e0b8b2e0b8a3e0b98c207c20416e6775' AS TEXT) WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT);
-- [factory-noise-barrier-4m]
--   en(46): 4m Factory Noise Wall — STC 34, HEB 120 | Angu
UPDATE products SET seo_title_en = CAST(X'346d20466163746f7279204e6f6973652057616c6c20e28094205354432033342c2048454220313230207c20416e6775' AS TEXT) WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT);
--   zh(24): 4米厂房隔音墙 STC 34，厂界降噪 | 安固
UPDATE products SET seo_title_zh = CAST(X'34e7b1b3e58e82e688bfe99a94e99fb3e5a29920535443203334efbc8ce58e82e7958ce9998de599aa207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT);
--   vi(40): Tường chắn ồn nhà xưởng 4m STC 34 | Angu
UPDATE products SET seo_title_vi = CAST(X'54c6b0e1bb9d6e67206368e1baaf6e20e1bb936e206e68c3a02078c6b0e1bb9f6e6720346d20535443203334207c20416e6775' AS TEXT) WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT);
--   th(38): กำแพงกันเสียงโรงงาน 4 ม. STC 34 | Angu
UPDATE products SET seo_title_th = CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b982e0b8a3e0b887e0b887e0b8b2e0b899203420e0b8a12e20535443203334207c20416e6775' AS TEXT) WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT);
-- [rail-transit-noise-barrier]
--   en(52): Rail & Metro Noise Barrier — NRC 0.90, STC 33 | Angu
UPDATE products SET seo_title_en = CAST(X'5261696c2026204d6574726f204e6f697365204261727269657220e28094204e524320302e39302c20535443203333207c20416e6775' AS TEXT) WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT);
--   zh(24): 轨道交通声屏障 NRC 0.90，低频 | 安固
UPDATE products SET seo_title_zh = CAST(X'e8bda8e98193e4baa4e9809ae5a3b0e5b18fe99a9c204e524320302e3930efbc8ce4bd8ee9a291207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT);
--   vi(53): Tấm chắn ồn đường sắt & metro NRC 0.90, STC 33 | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e20c491c6b0e1bb9d6e672073e1baaf742026206d6574726f204e524320302e39302c20535443203333207c20416e6775' AS TEXT) WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT);
--   th(49): แผงกั้นเสียงรถไฟและรถไฟฟ้า NRC 0.90 STC 33 | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b8a3e0b896e0b984e0b89fe0b981e0b8a5e0b8b0e0b8a3e0b896e0b984e0b89fe0b89fe0b989e0b8b2204e524320302e393020535443203333207c20416e6775' AS TEXT) WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT);
-- [bridge-noise-barrier]
--   en(54): Transparent Bridge Noise Barrier — 2.0 kPa wind | Angu
UPDATE products SET seo_title_en = CAST(X'5472616e73706172656e7420427269646765204e6f697365204261727269657220e2809420322e30206b50612077696e64207c20416e6775' AS TEXT) WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT);
--   zh(24): 桥梁透明声屏障 抗风载 2.0 kPa | 安固
UPDATE products SET seo_title_zh = CAST(X'e6a1a5e6a281e9808fe6988ee5a3b0e5b18fe99a9c20e68a97e9a38ee8bdbd20322e30206b5061207c20e5ae89e59bba' AS TEXT) WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT);
--   vi(50): Tấm chắn ồn cầu trong suốt, tải gió 2.0 kPa | Angu
UPDATE products SET seo_title_vi = CAST(X'54e1baa56d206368e1baaf6e20e1bb936e2063e1baa7752074726f6e67207375e1bb91742c2074e1baa369206769c3b320322e30206b5061207c20416e6775' AS TEXT) WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT);
--   th(48): แผงกั้นเสียงสะพานโปร่งใส รับแรงลม 2.0 kPa | Angu
UPDATE products SET seo_title_th = CAST(X'e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887e0b8aae0b8b0e0b89ee0b8b2e0b899e0b982e0b89be0b8a3e0b988e0b887e0b983e0b8aa20e0b8a3e0b8b1e0b89ae0b981e0b8a3e0b887e0b8a5e0b8a120322e30206b5061207c20416e6775' AS TEXT) WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT);

-- 3) 英文描述与参数表打架的两处
-- 厂房：参数表 core=80mm mineral wool 100 kg/m³，描述误写 80 kg/m³
UPDATE products SET seo_description_en = replace(seo_description_en, '80 kg/m³ mineral wool', '100 kg/m³ mineral wool') WHERE slug = 'factory-noise-barrier-4m';
-- 公路：参数表 loadingQty ~520 m²/40HQ，描述误写 600–800
UPDATE products SET seo_description_en = replace(seo_description_en, '600–800 m² per 40HQ', '520 m² per 40HQ') WHERE slug = 'highway-noise-barrier-3m';

-- 4) 同义词嵌入：英文补 sound barrier / acoustic barrier / noise wall，
--    越南语补 chống ồn，泰语补 แผงกั้นเสียง / กำแพงกันเสียง（中性说法，透明板也成立）
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'7472616e73706172656e742d616372796c69632d676c6173732d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;
UPDATE products SET description_en =
  substr(description_en, 1, instr(description_en, char(10)||char(10)) - 1)
  || CAST(X'20496e2074656e64657220646f63756d656e7473207468652073616d65206974656d2061707065617273206173206120736f756e6420626172726965722c20616e2061636f75737469632062617272696572206f722061206e6f6973652077616c6c2e' AS TEXT)
  || substr(description_en, instr(description_en, char(10)||char(10)))
 WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_en, char(10)||char(10)) > 100
   AND instr(description_en, CAST(X'736f756e642062617272696572' AS TEXT)) = 0;
UPDATE products SET description_vi =
  substr(description_vi, 1, instr(description_vi, char(10)||char(10)) - 1)
  || CAST(X'2054726f6e672068e1bb932073c6a1207468e1baa7752c2073e1baa36e207068e1baa96d2063c3b26e20c491c6b0e1bba3632067e1bb8d69206cc3a02074c6b0e1bb9d6e67206368e1bb916e6720e1bb936e20686fe1bab7632068c3a06e672072c3a06f206368e1bb916e6720e1bb936e2e' AS TEXT)
  || substr(description_vi, instr(description_vi, char(10)||char(10)))
 WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_vi, char(10)||char(10)) > 100
   AND instr(description_vi, CAST(X'6368e1bb916e6720e1bb936e' AS TEXT)) = 0;
UPDATE products SET description_th =
  substr(description_th, 1, instr(description_th, char(10)||char(10)) - 1)
  || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b89ce0b8a5e0b8b4e0b895e0b8a0e0b8b1e0b893e0b891e0b98ce0b899e0b8b5e0b989e0b8a2e0b8b1e0b887e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8ade0b8b5e0b881e0b88ae0b8b7e0b988e0b8ade0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b88720e0b8abe0b8a3e0b8b7e0b8ad20e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th, instr(description_th, char(10)||char(10)))
 WHERE slug = CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT)
   AND instr(description_th, char(10)||char(10)) > 100
   AND instr(description_th, CAST(X'e0b881e0b8b3e0b981e0b89ee0b887e0b881e0b8b1e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)) = 0;

UPDATE products SET updated_at = datetime('now') WHERE slug LIKE '%noise-barrier%';