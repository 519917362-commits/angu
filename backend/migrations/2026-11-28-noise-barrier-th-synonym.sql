-- 泰语补「ดูดเสียง」（吸声）：此前全站 0 次，而 8/9 款是 NRC 0.85 的吸声板。
-- 透明板（transparent-acrylic…）是纯隔声，不属吸声，故排除。
-- 上一版被 instr(description_th,'กำแพงกันเสียง')=0 的条件挡住——正文本来就有该词。
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'6d6574616c2d757072696768742d6e6f6973652d62617272696572' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'6d6574616c2d62656e742d6375727665642d6e6f6973652d62617272696572' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'66756c6c792d656e636c6f7365642d6e6f6973652d62617272696572' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'686967687761792d6e6f6973652d626172726965722d336d' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'65717569706d656e742d6e6f6973652d626172726965722d322e356d' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'666163746f72792d6e6f6973652d626172726965722d346d' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'7261696c2d7472616e7369742d6e6f6973652d62617272696572' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
UPDATE products SET description_th =
  substr(description_th,1,instr(description_th,char(10)||char(10))-1) || CAST(X'20e0b983e0b899e0b980e0b8ade0b881e0b8aae0b8b2e0b8a3e0b89be0b8a3e0b8b0e0b881e0b8a7e0b894e0b8a3e0b8b2e0b884e0b8b220e0b981e0b89ce0b887e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887e0b899e0b8b5e0b989e0b8a1e0b8b1e0b881e0b896e0b8b9e0b881e0b980e0b8a3e0b8b5e0b8a2e0b881e0b8a3e0b8a7e0b8a1e0b8a7e0b988e0b8b220e0b981e0b89ce0b887e0b881e0b8b1e0b989e0b899e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT)
  || substr(description_th,instr(description_th,char(10)||char(10)))
 WHERE slug=CAST(X'6272696467652d6e6f6973652d62617272696572' AS TEXT) AND instr(description_th,char(10)||char(10))>100 AND instr(description_th,CAST(X'e0b894e0b8b9e0b894e0b980e0b8aae0b8b5e0b8a2e0b887' AS TEXT))=0;
