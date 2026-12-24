-- 三篇护栏网长文（2026-12-24，用户指定：868 / 澳洲临时围栏 / 球场勾花网，仅英文）
-- 配图：各自产品主图裁 16:9（1200×675、q82 progressive），未引入第三方图片
-- 数字口径：全部取自站内已挂牌规格与价格（double-wire-fence-868、
--   temporary-fence-au-2100x2400、stadium-fence-50mm）；跨度、面积、每延米单价为公开数字的算术；
--   未新增认证、检测报告或性能宣称（AS 4687-1 仍按产品页口径写“按其尺寸与材料等级制造”）
-- 刻意绕开产品页两处已知缺陷：868 FAQ 的“100 m² ≈ 十一片 2.0×2.5 m”（实为 20 片）、
--   stadium 规格与 FAQ 写约 1200 m²/40HQ 而描述写 2000–4000 m²；正文只采用 1200，两处已报用户
-- zh/vi/th 正文留空：前台回落英文、canonical 指向 /en，不进 sitemap 与 hreflang

BEGIN IMMEDIATE;

INSERT INTO blog_posts (slug, category_slug, title_en, abstract_en, content_en, cover_image, status, publish_time, seo_title_en, seo_keywords_en, seo_description_en, created_at, updated_at)
SELECT '868-double-wire-fence-guide', 'buying-guide', '868 Double Wire Fence: What the 8/6/8 Grid Actually Buys', 'A rigid panel you can quote by the square metre, or a fence you have to quote by the linear metre. What the paired horizontals buy, where the 50 x 200 mm aperture stops helping, and when paying more for 358 is the cheaper decision.', '## The 30-second comparison

| System | Listed panel price | Rigid without a top rail? | Climb geometry | Visual read on a finished site | How it fails in service |
|---|---|---|---|---|---|
| 868 double wire, 8/6/8, 50 × 200 mm | USD 17 / m² | Yes — the paired horizontals act as a box section at every crossing | 44 mm clear between verticals; a fingertip can hook a horizontal every 200 mm | Crisp verticals, reads as designed rather than as security | Cut edges and bracket fixings rust first; a determined climber with a ladder is unaffected |
| Welded mesh, 50 × 50 mm, 2.0 mm wire | USD 18 / panel | Partly — it wants a top rail to hold its line | A 50 mm grid is a ladder in both directions | Cheap and busy | Dents where it is leaned on; 2.0 mm wire is a bolt-cropper job |
| Chain link, woven, 50 mm × 2.5 mm | Sold per roll | No — it needs rails, tension wire and bands | Climbable at any age | Industrial unless slatted | Sag between posts, then a cut diamond pulled open |
| 358 anti-climb, 76.2 × 12.7 mm, 4.0 mm wire | USD 26 / m² | Yes — a rigid sheet | 8.7 mm clear slot: no toehold, no finger purchase | Fine-textured, security-legible | Inland coating class on a coastal site |
| Concertina topping added to any of the above | USD 12 / coil | — | Makes the top 450 mm unpleasant | Aggressive; often refused in planning | Laced on without brackets, it sags into a handhold |

Two conclusions fall out of that table, and neither is about the aperture.

**The double wire is a structural feature, not a security feature.** Two 8 mm horizontals welded either side of each 6 mm vertical make a box section at every intersection, so the panel behaves as a grid rather than as a net: it holds flat across a 2.5 m span, it does not dent when someone leans on it, and it does not need a top rail or a re-tensioning visit in year two. That is what you are buying. It is not buying security — a 200 mm rung spacing is a ladder for anyone carrying a ladder, and if the brief says anti-climb, 868 is not a cheaper version of a 358 panel; it is a different product solving a different problem.

**On a sloping site, the panel price stops being the price.** Welded panels are rigid, so they step at the post rather than racking along the ground. Every step is an extra post, an extra bracket set, and often a cut panel — and posts and foundations are the half of the bill nobody can ship from a factory. At USD 17 / m² a 2.0 m panel lands at about USD 34 per linear metre and a 2.4 m panel at about USD 40.80, which is why two identical sites 300 m apart can come back with bids 30% apart. Quote the built line, not the mesh.

## 1. What 8/6/8 actually buys

A single 8 mm wire at 200 mm spacing sags between posts and oil-cans when it is hit. Split the same metal into two 8 mm wires with the vertical welded between them and you get the same weight in a section that resists bending in both directions. The consequences are practical rather than decorative:

- the panel arrives flat and stays flat over the full 2.5 m width;
- there is no tension wire to tighten after the first winter, because there is nothing flexible in the assembly;
- the verticals can be lighter (6 mm) than a single-wire equivalent would need, which is how the panel gets to about 8.4 kg/m²;
- the line survives being struck — a football, a trolley, a shopping trolley, a falling scaffold plank — and still looks like a line afterwards.

This is why the profile is the default boundary fence for sports grounds, schools, industrial parks and housing estates across Europe and Australia: it is the cheapest panel that reads as permanent.

## 2. Where the 50 × 200 mm aperture sits

Between a chain link fence and a security panel, the 50 × 200 mm grid is the middle answer, and it is worth being precise about what it does and does not do.

- **Horizontal gap.** 50 mm centre to centre, minus the 6 mm vertical, is a 44 mm clear opening. Too narrow for a boot toe; wide enough for fingers to hook.
- **Vertical gap.** 200 mm centre to centre is a rung spacing. Anyone fit can use it.
- **Pass-through.** A ball, a brick or a discarded bottle does not go through it, which is most of what a sports or roadside boundary is actually asked to do.

Compare that with a 358 panel, where the short dimension is 12.7 mm centre to centre and 8.7 mm clear: nothing can be gripped, so the panel cannot be walked up. The honest way to choose is to say which of those two failure stories matches the site. A school boundary that has had footballs and litter thrown over it needs 868. A compound that has had a fence cut needs the other profile, and no amount of double wire changes that.

## 3. Posts, brackets and the lift-out detail

The panel is the easy half. What makes an 868 line straight for twenty years is the connection between panel and post.

- **Posts.** 80 × 80 × 2.5 mm square hollow section with a welded base plate is the standard for 1.5 and 2.0 m panels. Move to 100 × 100 × 3.0 mm for 2.4 m panels on exposed ground — an open field, a ridge, or anywhere a wind assessment exists.
- **Spacing.** 2.5 m centres, matching the panel width, so every vertical lands on a support.
- **Fixing.** Steel brackets with M8 security bolts, and the panels through-bolted rather than clipped. The difference is what happens at 2 a.m. with a lever: a panel sitting in open clips can be lifted out of the posts; a through-bolted panel cannot be removed without undoing hardware that is on the protected side and has a security head.
- **Base.** Base plates bolted to a kerb or slab, or cast-in when the line runs over soil. Say which at quotation stage, because the two need different post lengths and the concrete is not in the fence price.

If a supplier quotes 868 without naming the post section, the wall thickness and the bracket type, they have quoted a mesh, not a fence.

## 4. Powder or PVC — the coating decision, not the colour decision

The wire is pre-galvanized to 40–60 g/m², and over that you choose one of two finishes:

- **Polyester powder at 60–80 µm.** The default. Sharp colour, low maintenance cost, and the right answer for inland sites. RAL 6005 green for sports and landscaping, 7016 anthracite for industrial estates, 9005 black for residential boundaries; custom RAL from 500 m², because the powder line is set up per colour.
- **PVC at 0.4–0.6 mm.** A thicker plastic skin over the zinc. It costs more and it is chosen for a reason: coastal air, heavy traffic pollution, or a site where the fence will be rubbed, brushed and leaned on. Where the powder is thin at an edge, the PVC is not.

On zinc, both systems reference EN 10244-2 for the coating itself, and powder adhesion follows EN 13438. Ask for the numbers and the test method rather than the sentence "galvanized and coated", which is what a cheap quotation says.

Expected life on our published figures: fifteen to twenty years inland, and eight to twelve years within about a kilometre of the coast — unless the specification moves to hot-dip galvanized wire at 240 g/m², which is the version to write down when the site is salt-exposed and the fence is not going to be replaced on a ten-year cycle.

## 5. Slopes, corners and the rigid-panel tax

Three details where an 868 quote quietly diverges from a chain link quote:

- **Stepping.** Rigid panels do not follow a slope; they step. Each step needs an extra post, and a proper step is level per bay with the difference taken at the post. Send the level survey and get the step-per-bay calculated; do not let the installer invent it on the day with a spade.
- **Corners.** A welded line turns at a corner post with brackets on two faces. Cheap installations turn at a normal post and lose plumb in the first year.
- **Cuts and touch-up.** Any panel cut to fit a gate or a step exposes bare steel at the wire ends. Zinc-rich paint on every cut, applied before packing where possible, is the difference between a fence that stays tidy and one that shows orange at year three.

Gates should come in the same profile, the same coating class and the same RAL number, with hinges, drop bolt and lock hardware quoted on the same line — a mismatched gate is not only an aesthetic problem, it is usually the weakest panel-equivalent on the site and it will be the part that gets replaced first.

## 6. When to stop buying cheap and specify 358

The 9 dollar per square metre gap between 868 and a 358 panel is about USD 22 per linear metre at 2.4 m height. It buys you: an 8.7 mm clear slot instead of a 44 mm one, a 4.0 mm wire that does not yield to hand cutters, and a panel that behaves as a sheet when it is attacked rather than as a grid.

Specify the security profile instead of 868 when any of these is true:

- the site has already been entered, or holds plant, copper, fuel, data or cash;
- the perimeter is unlit, unwatched, or outside a response time measured in minutes;
- the client is a utility, a rail operator, a detention or corrections facility, or an insurer who will ask what the fence is rated against;
- a topping is going to be added anyway — arm, brackets and labour for a topping usually close most of the price gap on their own, on top of a panel that is still climbable.

Specify 868, confidently, when the brief is a permanent boundary that must look deliberate, hold its line, stop balls and litter, and be budgeted as site development rather than as security.

## The five questions that decide the specification

1. **What is the fence actually being asked to do — define, contain, or delay?** Only the third answer pushes you up a product class.
2. **How high, and how exposed?** 2.4 m on open ground is a different post section, and the post, not the mesh, is what tells.
3. **What is the ground?** Level slab, kerb, soil, or slope. Slope is the one that adds money to a welded panel system.
4. **How far from salt, traffic pollution or industry?** Powder inland, PVC or hot-dip 240 g/m² where the air is doing the damaging.
5. **Where are the gates, and how many?** Every opening is hardware, maintenance, and the place where the line is weakest.

## What to write in the purchase order

- **Panel:** "868 double wire, 50 × 200 mm aperture, paired 8 mm horizontals, 6 mm verticals, welded at every intersection, 2.5 m wide."
- **Heights and quantities per height:** 1.5 / 2.0 / 2.4 m — a single blended quantity is how projects end up short of the tall panels.
- **Posts:** section and wall thickness, base plate or cast-in length, spacing at 2.5 m, and separate counts for line, corner, end and gate posts.
- **Fixings:** bracket type and M8 security bolt quantity per post, stated as through-bolted.
- **Coating:** pre-galvanized 40–60 g/m² plus polyester powder 60–80 µm, or PVC 0.4–0.6 mm, or hot-dip 240 g/m² for salt-exposed sites — with the RAL number and the test method for each figure.
- **Gates:** opening size, single or double leaf, hardware, matching profile and colour.
- **Ancillaries you will otherwise buy twice:** cut-panel touch-up paint, spare brackets and bolts, and base plates if any post lands on an existing slab.

Then the two commercial lines that decide your landed cost: minimum order is 100 m² per specification, and custom RAL colours start at 500 m² because the powder line is set up per colour. Standard heights and colours ship about 20 days from deposit; panels are palletised with cardboard interleaves, posts bundled separately, brackets and bolts boxed as a set — about 220 panels in a 40HQ. A 2.0 × 2.5 m panel is 5 m², so before you commit a quantity, convert your linear metres into panels at your own heights and check the count against that container figure rather than against a per-square-metre number that quietly assumes a different panel.', '/images/blog/868-double-wire-fence-guide.jpg', 'published', '2026-12-24 00:00:00', '868 Fence: Specs, Price, Posts and When 358 Wins', '868 fence, 868 mesh, double wire fence, 2d fence panel, 50 x 200 welded mesh, 868 vs 358', '868 double wire fence: what the 8/6/8 box section buys, post and bracket choices, powder or PVC coating, slope stepping, and when a 358 panel is the better buy.', '2026-12-24 00:00:00', '2026-12-24 00:00:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = '868-double-wire-fence-guide');

INSERT INTO blog_posts (slug, category_slug, title_en, abstract_en, content_en, cover_image, status, publish_time, seo_title_en, seo_keywords_en, seo_description_en, created_at, updated_at)
SELECT 'australian-temporary-fence-guide', 'buying-guide', 'Australian Temporary Fencing: Panels, Feet, Wind and Fleets', 'The 2100 x 2400 mm module, why the frame is 32 mm, when a concrete beats a plastic foot, and why the thing that flattens temporary fencing is shade cloth rather than intruders.', '## The 30-second comparison

| Item | Listed price | Module | Frame and mesh | Ballast | Where it belongs | How it fails in service |
|---|---|---|---|---|---|---|
| Australian temporary fence panel | USD 38 / panel | 2100 × 2400 mm | 32 mm OD × 1.6 mm wall frame, 60 × 150 mm mesh | Concrete block 300 × 600 × 150 mm, about 28 kg, or a filled plastic foot | Building sites, civil and road works, pipeline projects, events, mine sites, vacant land | Under-ballasted line comes down in the first strong wind; thin zinc dies after a few seasons of stacking |
| North American temporary fence panel | USD 32 / panel | 6 ft × 10 ft (about 1.83 × 3.05 m) | Tubular frame, 50 × 100 mm mesh | Steel or plastic foot, driven pin where the ground allows | Job sites in the US/Canadian pattern, longer runs at lower height | Sag and panel mixing when fleets of different heights are clipped together |
| Concrete block foot | Included per site spec | 300 × 600 × 150 mm | — | about 28 kg dry | The default a wind assessment assumes | Moved by hand by whoever wants a gap, which is the whole point of the assessment |
| Plastic foot | Included per site spec | Water or sand filled | — | Whatever you actually put in it | Frequent-relocation work where handling weight dominates | A half-filled foot is worse than none: it looks secured and behaves like it is not |
| Stage and crowd barrier | USD 35 / panel (steel) | 1.1 × 2.0 m | Solid frame, foot plates, interlocking heads | Crowd pressure, not wind | Queues, perimeters of a stage, pedestrian management | Not a site fence: it is designed for people leaning, not for holding a site against weather and entry |

Two conclusions, and both are about time rather than about steel.

**"Temporary" is a duration claim, not a specification.** The panels that get bought for a six-month job are very often still on a site three years later, or are on their ninth hire, stacked outdoors between jobs and dragged across hardstand. That is why the galvanizing is the decision: these panels are hot-dip galvanized at 240 g/m², and on the same yard, a lighter-coated panel is a five-season asset while a 240 g/m² panel is a fifteen-year one. Price the fleet over its service life, not over the job that triggered the purchase order.

**What brings temporary fencing down is wind, not intruders.** Nobody attacks a site fence with the wind; the wind does it for them. The single most common field modification — hanging shade cloth or a privacy screen on a line that was ballasted for bare mesh — roughly doubles the wind load on the panel, and the ballast was already the weak element. Every other failure on this list is cosmetic next to a line lying across a footpath.

## 1. Why the module is 2100 × 2400 mm

Australian temporary fencing is one size for a reason. 2100 mm high and 2400 mm wide is the module written into AS 4687-1 and into state-by-state site induction practice, and it is one size because hire fleets are mixed: your panel will be clipped to somebody else''s panel on somebody else''s site.

- **2400 mm** is the widest panel two people can carry and stand up on a hardstand without lifting equipment. That is a handling decision, not an aesthetic one, and it sets the whole logistics chain — 5 panels to a pack, blocks palletised separately.
- **2100 mm** is high enough that a person cannot swing a leg over the top rail from a standing start, while remaining the size that hire fleets, stillages and site gates are built around.
- **32 mm OD frame** is the tube size that the standard clips, couplers and feet are made for. 25 mm frames exist for light domestic work; on a commercial site they are the panel everyone complains about at the gate, and clips from a 32 mm fleet will not sit on them properly.

A panel that is 50 mm out in either dimension does not look wrong in a photograph. It becomes a conversation at the gate every time it is mixed into an existing line — which is precisely what happens on a hire fleet.

## 2. Frame and mesh: the 60 × 150 mm choice

The frame is a 32 mm OD galvanized tube with a 1.6 mm wall: welded top and bottom rails, a vertical at each end and a mid-rail, with 60 × 150 mm mesh welded into the frame.

That mesh is deliberately more open than the 50 × 100 mm used on North American panels, and the reason is air. A 60 × 150 mm grid passes substantially more wind than a 50 × 100 mm grid of the same wire, which matters in cyclonic and high-wind regions and in long, unsheltered runs along roads and racecourses. It is also easier to see through on a busy site, which is a safety point when the fence line separates plant movements from pedestrians.

Panel weight is about 32 kg: two people, one panel per trip, stacked on edge against a stillage. If your crew is one person and a ute, that number decides your installation rate long before the fence price does.

## 3. Feet: 28 kg of concrete, or a foot you must actually fill

The 300 × 600 × 150 mm concrete block, about 28 kg, is the default on Australian sites and it is what a wind assessment assumes, because its ballast is fixed and inspectable: you can see whether it is there.

Plastic feet are lighter to move, do not chip paving, and can be emptied for transport. The catch is behavioural rather than structural: they only work when they are filled, completely, with water or sand. A half-filled foot provides roughly half the ballast and — worse — the appearance of a secured line, so nobody checks it. If feet are going onto a fleet with casual labour, specify concrete and accept the handling cost.

The arithmetic that decides this on a real job: in a 40 ft container you can take about 200 panels with no blocks, or about 120 panels together with 120 concrete blocks. If the site needs block ballast on every post, the second option is the honest one, and freight per metre of fence roughly moves accordingly. Work it out before you order, not when the line is half erected.

## 4. Shade cloth turns the fence into a sail

Mesh passes wind. Cloth does not. Fixing shade cloth, a privacy screen or a hoarding sheet to a temporary line converts each panel from a sieve into a flat plate loaded side-on, and the ballast that held bare mesh is suddenly under-sized — which is why our guidance is to treat cloth as roughly doubling the wind load and to re-derive blocks per panel rather than adding one more block "to be safe".

Three practical rules:

- decide the cloth coverage before the fence is quoted, and tell us the wind region — ballast per panel is a calculated figure, not a preference;
- clip the cloth so it cannot pocket in gusts; a loose top edge is where the tearing starts and it is also a self-inflicted sail;
- treat every 20 m of clothed fence as needing an inspection after a storm warning, because the line fails progressively: one panel down, then the neighbour, then a 60 m gap across a footpath.

## 5. Clips, couplers, turns and the theft question

Panels link with interlocking clips or couplers, and the line can turn at any panel — that flexibility is the product''s main advantage over a permanent fence and also its main weakness.

- **Lift-off.** A clipped panel can be lifted out of its feet. Where a site holds plant, copper, fuel or tools, the anti-lift detail is not optional; it is the reason the fence exists.
- **Turns.** A corner needs a proper post and clip arrangement, not two panels leaning against each other. Corners are where a line first goes out of plumb and then leaks.
- **The gaps nobody plans for.** A site gate that is propped open for three weeks converts the entire specification into paperwork.

A site panel is not a crowd barrier. Where the load comes from people rather than weather — a queue, a stage front, a finish line, a pit entrance — the correct product is a barrier rated for crowd pressure: a steel crowd control panel at 1.1 × 2.0 m in 1.5 mm perforated steel carries a published 300 kg/m rating at about 25 kg, folds its feet flat for stacking, and hooks to the panel beside it so the line cannot be walked apart. An aluminium barrier at 1.2 × 1.0 m and about 10 kg is the version for venues that load in and out weekly, and the two share the same hook, so they can run as one line. A temporary mesh panel has no crowd rating at all: its stability is ballast sitting under a foot, and a pushing crowd does not cut through it — it lifts the whole assembly off the blocks.

Tell us the existing foot and clip type when you are topping up a fleet. Matching the receiver is what keeps old and new stock standing at the same height, and mixed heights are what a safety inspector photographs first.

## 6. Buying for a fleet instead of a job

If you are a hire company, a civil contractor or a mining services firm, the panel is an asset that will be loaded, dropped, stacked outdoors and inspected by customers. Four things decide your cost per hire week:

- **Zinc.** Hot-dip at 240 g/m² is the whole argument. The panels get dragged, stacked on edge and stored outside for years.
- **Frame gauge.** 1.6 mm wall in a 32 mm tube is where a fleet stops developing bent rails in year two.
- **Handling geometry.** 2100 × 2400 mm, about 32 kg, five to a pack: matches the crews and the trucks your industry already runs.
- **Standardisation.** One module, one clip type, one foot type across the fleet. Mixed stock is a permanent tax on your installation labour.

Minimum order on this panel is 50 panels, which is a part load rather than a container, and standard production is about 20 days from deposit. Panels ship bundled five to a pack, blocks palletised separately, clips and couplers boxed.

## The five questions that decide the order

1. **How long is it really going to stand?** Six months of hire economics or five years of ownership are different products, and the price gap between them is a rounding error next to replacement.
2. **What is the wind region, and will cloth go on it?** This decides ballast per panel and possibly the frame — and it must be answered before the quote, not after the first storm.
3. **Concrete or plastic feet?** Inspectability and stability against handling weight. Be honest about who will actually fill the plastic ones.
4. **What does your existing fleet use?** Panel height, frame OD, clip and receiver type. Mixed stock is the most expensive cost saving available.
5. **What is behind the fence?** If the answer is copper, fuel, tools or an open excavation, specify anti-lift and gate discipline rather than assuming the mesh does the work.

## What to write in the purchase order

- **Panel:** "Temporary fence panel 2100 × 2400 mm, 32 mm OD × 1.6 mm wall frame, 60 × 150 mm mesh, welded rails and end verticals, mid-rail."
- **Finish:** hot-dip galvanized to 240 g/m², with the coating test method named and mill certificates for wire and zinc.
- **Feet:** type and quantity — concrete blocks 300 × 600 × 150 mm at about 28 kg each, or plastic feet stated as supplied empty with the fill medium named — and blocks per panel if cloth is planned.
- **Connectors:** clip or coupler type and quantity per panel, matched to the existing fleet where this is replacement stock.
- **Quantities and split:** panel count, foot count, spare clips, and whether the delivery is a part load (50-panel minimum) or a container at roughly 200 panels, or roughly 120 panels with 120 blocks.
- **Project data:** wind region, cloth coverage percentage, delivery port, and the height of your current stock so the receiver matches.

One line worth adding to any temporary fence order, because it is cheap and always forgotten: a count of spare clips and one spare panel per 100. Clips walk away from every site, and a missing clip turns a 32 kg panel into a leaning one.', '/images/blog/australian-temporary-fence-guide.jpg', 'published', '2026-12-24 00:20:00', 'Temporary Fence Panels 2100 x 2400: Buying Guide', 'temporary fence panels, 2100 x 2400 fence panel, AS 4687 temporary fencing, construction site fence, hire fleet fencing, shade cloth wind load', 'How to buy Australian temporary fencing: the 2100 x 2400 mm module, 32 mm frames, concrete blocks or plastic feet, shade-cloth wind load and container maths.', '2026-12-24 00:20:00', '2026-12-24 00:20:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'australian-temporary-fence-guide');

INSERT INTO blog_posts (slug, category_slug, title_en, abstract_en, content_en, cover_image, status, publish_time, seo_title_en, seo_keywords_en, seo_description_en, created_at, updated_at)
SELECT 'sports-court-fence-specification-guide', 'buying-guide', 'Sports Court Fencing: Wire Gauge, Height and Ball Impact', 'Why a woven 3.0 mm fence outlives a cheaper welded panel behind a goal, how to set height by duty across 3, 4 and 6 m, and the tension hardware that quotes quietly drop.', '## The 30-second comparison

| System | Listed price | Wire and mesh | What happens when a ball hits it | Heights made | How it fails in service |
|---|---|---|---|---|---|
| Sports court chain link fence | USD 35 / m² | 3.0 mm wire, 50 mm diamond, woven | Flexes and returns to shape — no permanent dent | 3.0 / 4.0 / 6.0 m | Zinc thinned by abrasion at post collars; loose tension wire after the first season of leaning |
| Garden-duty chain link | USD 25 / roll | 2.5 mm wire, 50 mm diamond, woven | Also flexes, but stretches permanently under repeated impact | 1.0 – 4.0 m | Sag, then bulges where balls land most often |
| 868 double wire panel | USD 17 / m² | 8/6/8 wire, 50 × 200 mm welded | Dents. A rigid welded grid does not recover | 1.5 / 2.0 / 2.4 m | Dented panels replaced as consumables; cut edges rust |
| 358 anti-climb panel | USD 26 / m² | 4.0 mm wire, 76.2 × 12.7 mm welded | Barely moves — and the impact energy stays in the panel and post | 2.0 / 2.4 / 3.0 m | Rarely fails; wrong product, wrong budget, for a pitch boundary |
| Welded mesh, 50 × 50 mm | USD 18 / panel | 2.0 mm wire welded | Dents and the welds are the hinge | to 2.4 m | Oil-canning, then crack at the weld line |

Two conclusions, and the first one reverses most comparisons.

**Behind a playing surface, the deciding property is recovery, not strength.** A cricket ball, a football struck freely or a hockey ball off a board arrives with enough energy to deform thin steel. A woven chain link fence takes that energy by moving — the diamonds articulate, the mesh stretches a few millimetres and returns — so ten thousand impacts later the fence looks like the day it went up. A welded panel cannot articulate: the crossings are fused, so the wire yields instead, and the dent is permanent. The cheaper welded panel is not cheaper; it is a consumable you buy annually instead of a fence you buy once.

**Height and post spacing decide the bill, not the mesh.** The same 3.0 mm wire is USD 35 per square metre at 3 m or at 6 m, but a 6 m fence of the same length presents double the wind area and roughly four times the overturning moment at the base of each post, needs a heavier post and a properly tensioned top rail, and often needs an engineer''s sign-off. When quotes for "the same fence" differ by 40%, the difference is almost never in the mesh price — it is in the posts, the rails and the height you were quoted against.

## 1. Wire gauge is the whole decision

Sports court fencing is specified in one number: the wire. This product is 3.0 mm wire at a 50 mm diamond mesh, in Q195 low-carbon steel with a tensile range of 350–550 MPa, hot-dip galvanized at 120 g/m² or better.

- **3.0 mm versus the 2.0 mm sold as garden fencing** is 50% more diameter, which is 125% more cross-sectional area and far more than that in bending resistance at the diamond. That is the difference between a fence that contains a basketball court and a fence that develops a bowl-shaped bulge behind the free-throw line by the second year.
- **50 mm is the aperture that actually stops the balls.** Tennis, cricket, hockey and street-hockey pucks stay on the correct side of the fence. Bigger openings turn the fence into a ball collector for the neighbouring plot, which is how a court gets its first complaint.
- **Tensile strength matters for a reason you will not notice.** The 350–550 MPa band is what allows the mesh to stretch during impact and recover. Wire at the bottom of the range, or worse wire that has been over-annealed, stretches and stays stretched. This is why mill certificates for the actual batch — tensile and zinc weight, not a generic datasheet — are worth asking for by name.

## 2. Woven, not welded

This is the property that makes chain link the standard behind goals and bats, and it is worth understanding rather than just repeating.

A woven fence is a single continuous spiral of wire, knuckled at every crossing. Nothing is fused. Under load, several rows of diamonds share the force by rotating slightly, and the local deformation disappears when the load goes. A welded panel has no such mechanism: the load goes into one or two wires at one crossing, the steel yields, and you get a permanent dent that also concentrates the next impact in the same place.

That is the whole reason a double wire panel has no business behind a goal line, however well the same profile performs as a school or factory boundary: it is engineered to resist bending, and resisting bending is exactly how a permanent dent is made.

The corollary is that a court fence must be installed with the tension system working, not just standing:

- the mesh is pulled tight along the run and tied at the ends;
- a top tension wire or top rail carries the head of the fence so it cannot belly;
- turnbuckles and tension bands exist to be adjusted — one light re-tensioning in the first spring is normal, not a defect;
- a slack fence makes noise, looks untidy, and lets a ball pass through a gap that was drawn as a straight line.

## 3. Height by duty

Three heights are made for this product — 3.0 m, 4.0 m and 6.0 m — and the choice is dictated by where the ball arrives, not by what looks proportionate.

- **3.0 m** is the working default for tennis, basketball, netball and multi-use court enclosures: high enough that a normally struck ball is stopped within the court, transparent enough that the fence is not a wall in a residential street.
- **4.0 m** is where clients put it behind the baselines and behind goals, which is where the ball arrives fastest and at the steepest angle, and where a rebound off a 3 m fence has a habit of leaving anyway.
- **6.0 m** is backstop duty: baseball and softball, batting practice, football driving range, and any court sitting under a flight path or next to a school window that has already been hit.

Two things to check before fixing the height, because both are free to ask and expensive to change later: any planning condition or HOA/school rule that caps fence height at the boundary, and the sightline requirement of the neighbours or the coach who films matches. A 6 m fence is a planning conversation; a 4 m fence behind the goals with 3 m elsewhere usually is not.

## 4. Posts, rails and the sag that appears in year two

The published geometry is 60 mm × 2.5 mm round steel posts at 3.0 m centres, with mesh supplied on 10, 15 or 25 m rolls.

That post spacing is not a preference. Woven mesh hangs its whole length off the end posts and the line posts; every metre you add between posts transfers more of the mesh''s tension and every ball impact into a longer unsupported span, and that is exactly where the first bulge appears. At 4 m and 6 m heights, ask for the post specification to be recalculated rather than copied from the 3 m detail — the overturning moment at the base of a 6 m post is a different problem from a 3 m post, and soil that holds a 3 m post in a lawn may not hold a 6 m post in wind.

The parts that decide whether the line looks straight in three years, all of them cheap and all of them the first thing a cost-cutting quote removes:

- a top rail on tall or high-use runs, with the mesh secured to it;
- a top tension wire with a turnbuckle on every run;
- proper end and corner strain assemblies, because those are where the whole run''s tension lands;
- deep-enough post foundations in the actual soil of the site, which is the only item on this list that is expensive to fix later.

## 5. Coating: 120 g/m², and the two sites that need more

Hot-dip galvanizing at 120 g/m² or better is the baseline here, and it is deliberately above the 60 g/m² that garden-grade mesh is often shipped at. The standard references we work to on this line are ASTM A392 and EN 10223-2, and each batch''s actual zinc weight and wire tensile come through on mill certificates.

Two environments shorten the story and should change the specification rather than the maintenance budget:

- **Pool decks and aquatic centres.** Chlorinated, humid air attacks zinc far faster than inland air. This is one reason the heavy-gauge option is specified around pools at all, but ask for the coating figure to be stated, not assumed.
- **Coastal clubs.** Within a couple of kilometres of salt water, the honest options are a PVC-coated mesh in green (which puts a plastic layer over the zinc) or a specification with the zinc raised and the fixings — bands, bolts, rails, brackets — written to the same standard as the mesh. In practice it is the small black hardware that goes first and makes a new fence look ten years old.

## 6. Gates, screens and the wind you have just invited in

A court fence is a permeable fence, and that permeability is what allows a 6 m height to stand on ordinary posts. Put a screen on it and you change the structural problem.

- **Privacy and windbreak slats** are specified constantly on sports fences and they are the single most common un-engineered modification in the category. Slats over half the area roughly halve the open fraction; the wind load on the line rises accordingly, and posts, rails and foundations that were adequate as a mesh fence may not be. If screening is in the brief from the start, say so and have the post spacing and foundations designed for the screened condition — adding slats to an existing fence is how leanings start at the third post.
- **Gates** should be framed, with a rails-and-tension arrangement of their own, hung so the mesh tension is not carried by the hinges. Two-leaf gates on wide vehicle accesses want a central post or a much heavier frame; a sagging gate is the first thing every parent photographs.
- **Ball-stop above buildings** — where a court sits next to a car park, a road or a first-floor window — is a separate panel above the fence line, with its own posts and its own engineering. Treat it as its own line item in the order rather than as extra mesh.

## The five questions that decide the specification

1. **Which sport, and where does the ball arrive hardest?** That fixes height by zone, and it usually ends as 3 m general with 4–6 m behind the target.
2. **How high, and is there a height cap?** A 6 m fence is a structural and planning item before it is a fencing item.
3. **What is the soil?** Post founding is the expensive, irreversible part; mesh can be re-tensioned, a leaning line cannot be argued with.
4. **How corrosive is the air?** Inland, poolside and coastal are three different coating conversations.
5. **Is a screen wanted now or later?** If later, design for it now; that one sentence saves a line.

## What to write in the purchase order

- **Mesh:** "Chain link, woven, 50 mm diamond, 3.0 mm wire, knuckled selvage, hot-dip galvanized 120 g/m² minimum, to ASTM A392 / EN 10223-2."
- **Height by zone** and roll length (10 / 15 / 25 m), stated per run rather than as one blended quantity.
- **Posts:** 60 mm × 2.5 mm round at 3.0 m centres, with lengths for each height and foundation type named; separate call-out for end and corner strain posts.
- **Tension hardware:** top rail where specified, top tension wire, tension bands, brackets and turnbuckles — itemised, since these are the parts a low quotation quietly drops.
- **Gates:** opening width, leaf count, frame gauge, latch and hinge type, mesh matched to the fence.
- **Certificates:** mill certificates for wire tensile and zinc coating for the delivered batch.

Two commercial lines to know before you budget: minimum order on this line is 200 m² — roughly 67 m of 3 m high fence — and about 1,200 m² loads a 40HQ, with rolls wrapped in protective film and posts bundled separately in the same container. Standard production is 7–15 days. If you want to see and bend the wire before committing, an A4 sample is free and you cover only the courier charge; a set goes out in two or three working days.', '/images/blog/sports-court-fence-specification-guide.jpg', 'published', '2026-12-24 00:40:00', 'Sports Court Fence Spec: 3.0 mm Wire, 3-6 m High', 'sports court fence, tennis court fence, basketball court fencing, ball stop fence, 3mm chain link fence, stadium fence height', 'Specifying sports court chain link: why 3.0 mm woven wire survives ball impact, how to set height by duty, post spacing, tension hardware and poolside coating.', '2026-12-24 00:40:00', '2026-12-24 00:40:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = 'sports-court-fence-specification-guide');
COMMIT;

-- 验收：三行、均 published、英文正文长度、其余语种为占位
SELECT slug, status, length(content_en), length(content_zh), length(content_vi), length(content_th), cover_image
  FROM blog_posts WHERE slug IN ('868-double-wire-fence-guide','australian-temporary-fence-guide','sports-court-fence-specification-guide')
 ORDER BY publish_time;
