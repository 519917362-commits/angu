-- 修 metal-upright-noise-barrier 的交期自相矛盾。
-- 该产品的 specs_en 里写着 "Lead Time: 10-20 days"（页面参数表和 JSON-LD
-- 的 additionalProperty 都渲染成这个），但 lead_time_days 为空，
-- leadTimeRange() 回退 20 天，于是同一段 JSON-LD 同时出现：
--   additionalProperty  Lead Time = 10-20 days
--   offers.deliveryLeadTime      = 20-20 天
-- Google 读到两个互相打架的值。
UPDATE products
   SET lead_time_days = '10-20',
       updated_at = datetime('now')
 WHERE slug = 'metal-upright-noise-barrier'
   AND (lead_time_days IS NULL OR lead_time_days = '');
