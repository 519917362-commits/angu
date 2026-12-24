-- 358 防攀爬护栏网 SEO 长文（2026-12-24，用户指定，仿 noise-barrier-types-comparison 的结构）
-- 配图：用户提供的高安全围栏场景图，裁 16:9 / 1200×675 / q82 progressive，183 KB → /images/blog/358-anti-climb-fence-guide.jpg
-- 数字口径：全部取自站内已发布产品页（anti-climb-fence-358、double-wire-fence-868、
--   security-fence-barbed-top、razor-barbed-wire-bto22）的挂牌价与规格；未新增任何认证、检测报告或性能宣称。
--   其中 8.7 mm 净开口、1,300 m²/40HQ 两项是由公开规格相减得出的算术，正文已写明“下单前向工厂复核”。
-- vi/th 正文保持默认值（低于 blog-locales 的 200 字符门槛）：前台回落英文、canonical 指向 /en，
-- 不进 sitemap 与 hreflang，避免自报重复内容；待用户排定后再补真实译文。

BEGIN IMMEDIATE;

INSERT INTO blog_posts (slug, category_slug, title_en, title_zh, abstract_en, abstract_zh, content_en, content_zh, cover_image, status, publish_time, seo_title_en, seo_title_zh, seo_keywords_en, seo_keywords_zh, seo_description_en, seo_description_zh, created_at, updated_at)
SELECT '358-anti-climb-fence-guide', 'buying-guide', '358 Anti-Climb Fence: Mesh, Posts, Coating and Topping', '358 防攀爬护栏网：网孔、立柱、涂层与顶部附件', 'The 358 in the name is only the aperture — 76.2 × 12.7 mm in 4.0 mm wire. Post section, coating class, topping and gate are what decide the perimeter, and none of them is in the number.', '名字里的 358 只规定网孔：76.2 × 12.7 mm、4.0 mm 丝。真正决定周界成败的是立柱截面、涂层等级、顶部附件与大门，这四样都不在那个数字里。', '## The 30-second comparison

| System | Listed panel price | What it really stops | Mesh weight | Where it belongs | How it fails in service |
|---|---|---|---|---|---|
| 358 welded anti-climb panel, 76.2 × 12.7 mm, 4.0 mm wire | USD 26 / m² | A climb: no toehold, no handhold. A cut: grinder or hydraulic cutter only | ~9.3 kg/m² | Substations, data centres, fuel and water works, prisons, border posts | Inland coating class installed on a coastal site; daylight left under the line |
| 358 panel on 45° Y-arm posts, barbed or razor topped | USD 38 / m² | Going over the top | same mesh, plus the arm | Airside and high-security perimeters — anywhere someone intends to come over | Topping never inspected; brackets carried over from a lighter system at 4 m |
| 868 double wire, 8/6/8, 50 × 200 mm | USD 17 / m² | Casual intrusion and pushing; stiff enough that nobody leans it over | ~8.4 kg/m² | Factory boundaries, schools, logistics parks, warehouse yards | A ladder plus hand tools defeats it; the 200 mm slot is a toehold |
| Chain link, woven, 50 mm × 2.5 mm | sold per roll | Very little on its own | ~12.5 kg/m² at this gauge | Sports grounds, intermediate boundaries, stock containment | Cut one wire, pull a diamond open, step through |
| Welded mesh, 50 × 50 mm, 2.0 mm wire | sold per panel | Almost nothing | light | Residential and plant boundaries, machine guarding | 2.0 mm wire is a bolt-cropper job and the sheet springs back open |
| Concertina BTO-22 added above an existing line | USD 12 / coil | Hands and shoulders in the top 450 mm | — | A fence that is already standing and cannot be rebuilt this year | Laced on without brackets, it sags into a handhold |

Two conclusions fall out of that table, and both are the opposite of how perimeter fencing is usually bought.

**The price gap that buyers argue about is not the one that matters.** USD 17 against USD 26 is a 24% difference on the mesh — and on a 2.4 m fence it is USD 40.80 against USD 62.40 per linear metre of panel, before posts, foundations, gates, installation and the traffic you will route past the line while it is being built. Ask every supplier for the finished price per linear metre of the completed fence. When you do, the mesh price stops being the argument and the post section, the base detail and the gate schedule start being it.

**None of these fences denies anything; all of them only delay.** A 4.0 mm welded wire in a 358 panel takes an angle grinder — minutes, bright, loud, and it needs a battery or a generator on site. A 50 mm woven diamond takes a pair of bolt croppers — seconds, quiet, no power. That is the whole difference, expressed in time. Delay is only worth buying if something detects the breach and somebody responds inside that window, so decide your detection and response first and then buy the minutes you actually need.

## 1. What "358" specifies, and what it leaves out

The number is the aperture in inches: 3 in × 0.5 in, drawn in 8-gauge wire — 76.2 × 12.7 mm and 4.0 mm in metric. Post section, coating class, panel height, edge finish: none of that is in the number, and every one of them is a line you have to write yourself.

Two details inside the aperture do the security work.

- **The clear opening is smaller than the quoted number.** 12.7 mm is measured wire centre to wire centre. Take out the 4.0 mm wire and the slot a finger can enter is 8.7 mm. A climbing boot needs roughly 100 mm to place a toe; a gloved hand needs about 25 mm to wrap a wire. The narrow direction of a 358 panel offers neither, which is why the only way up a well-built panel is to hook the top edge and hang — a much slower and more visible operation than walking up a chain link fence.
- **The panel is welded, not woven.** Each crossing is fused, so severing one wire does not release a diamond that can be spread into a hole. The sheet behaves as a sheet: cut it and the breach stays exactly the size you cut. Wire that diameter does not yield to hand bolt croppers either, so the entry tool becomes a grinder or a hydraulic cutter — slow, noisy and dependent on a power source.

Two panels quoted as "358" can still differ by a factor of two in installed cost, because the number says nothing about whether the panel is cold-formed with a vertical rib for stiffness, how the top edge is finished, what zinc is on the wire, or what holds it up.

## 2. The panel is only half the system

A 358 panel is a rigid sheet. Unlike a woven fence, it does not shed load sideways into the neighbouring panel, so the wind pressure on each square metre is carried down the two posts it is bolted to and into the ground under them. That one fact drives most of the rest of the specification.

- **Posts.** 60 × 60 × 2.5 mm square hollow section up to 2.4 m panel height; 80 × 80 × 3.0 mm for 3.0 m panels, gate posts and exposed runs. If a structural engineer hands you a design wind pressure, the post section and the foundation are their calculation to sign, not the mesh supplier''s assumption.
- **Spacing.** 2.5 m centres, matching the standard panel width. Widening centres saves posts and adds top deflection; a fence that visibly flexes when you lean on it is a maintenance item and a psychological one.
- **Fixing.** A 40 × 5 mm flat clamp bar with M8 security bolts — Torx-pin or one-way heads. The point of a security bolt is that nothing can be undone from the outside with a spanner. Check which face the clamp bar bears on and where the bolt heads end up: on careless assemblies the panel can be released from the protected side.
- **Base.** Cast-in concrete, chemical anchor into an existing slab, or a post shoe bolted to a kerb where you cannot excavate. This is the part no factory can ship you, and it is usually where two bids for the same drawing diverge.
- **Ground clearance.** Keep it under 50 mm. A 150 mm gap under an otherwise perfect anti-climb line turns its bottom 150 mm into a cutting zone and a crawl space — the most common defect at hand-over, and the cheapest one to prevent.

## 3. Coating is the question you answer in year ten

Two specifications cover nearly every project.

- **Inland standard.** Wire galvanized at 40–60 g/m², then polyester powder coated at 60–80 µm in RAL 6005, 7016, 9005 or 7035. Fifteen to twenty years before cosmetic rust on a dry site where the coating was not damaged during installation.
- **Coastal, marine or de-icing salt.** Hot-dip galvanized at 240 g/m² after fabrication, tested to EN 10244-2, then powder coated over it. Within roughly a kilometre of salt water — or anywhere the highway authority spreads salt — this is the version that belongs in the specification, and it is the version that cannot be retrofitted later.

Specifying the flat face of the wire is the easy half. Coatings fail at the details:

- cut edges and drilled holes for gate hardware, which the factory should touch up with zinc-rich paint before packing;
- weld points, where pre-galvanized wire has been burned through during welding;
- the sandwich under the clamp bar and at the panel-to-post interface, where water sits for days after rain;
- the bottom 300 mm: splash, grit, brush cutters, fertiliser, and the lawn mower that hits the same post twice a week for a decade.

Ask for zinc mass in g/m² with the test method named, powder thickness in µm with the measurement method, and the RAL number rather than a colour name. "Hot dip galvanized and powder coated" with no numbers is not a specification, and it is what almost every cheap quotation says.

## 4. Toppings: what you are actually buying

Most attempts on a mesh fence go over the top or under the bottom. Very few go through the middle of a 358 panel, because that is the part that needs a grinder.

**The arm.** A post welded with a 45° Y-arm puts the topping on the outside face and angles it away, so a person at the top is pushed out and down instead of being able to throw a leg over. A 2.4 or 3.0 m panel under an arm reaches 3.0–4.2 m overall.

**The wire or blade on the arm.** Barbed wire where the site has to look industrial and be cheap to maintain: two strands of 2 × 2.5 mm wire, four-point barbs at 75 mm centres. Concertina where the deterrent has to be legible from the road: BTO-22 — 22 mm blades at 26 mm spacing on a 2.5 mm high-tensile core, expanded to 450 mm, with 120 g/m² or better of zinc on both blade and core. The blade coating is the part people forget; it decides whether the coil still looks dangerous after two wet seasons, and a deterrent that has rusted orange has stopped deterring.

Three honest caveats before you specify a topping:

- Coil or barbed strand laced to a fence without brackets sags until it becomes a handhold. The bracket is not an accessory.
- Blade toppings require an inspection routine, cut-resistant PPE, and they turn every repair on the line into a two-person job. Planners, insurers and client safety officers restrict them in some jurisdictions and in some settings — schools, pedestrian frontages, public sport grounds. Ask before the fence is manufactured, not after.
- An electrified topping is a different system with its own certification, signage, earthing and maintenance obligations. It is designed and signed off by whoever owns that certification, not added on site by the fencing crew.

## 5. Where 358 is the wrong fence

- **A boundary with no intrusion history and no audit requirement.** 868 double wire at USD 17 / m² is stiff, looks deliberate and costs materially less. If the brief is "define the site and stop casual entry", paying a 50% premium for anti-climb geometry is buying a specification nobody has to meet.
- **Anything temporary.** A construction-phase perimeter should be a temporary system: driven or weighted posts, panels that come off intact and go to the next site. A permanent line cast into concrete cannot be recovered when the job ends, and taking it out is a cost with no residual value.
- **Where the client''s real requirement is screening.** The value of this mesh is that you see through it in both directions — daylight, cameras, patrols, and the drone that lands inside an opaque yard. Put PVC slats over half the area and you have roughly doubled the wind load on posts designed for an open mesh. If screening is needed, engineer it as its own line item with its own post calculation.
- **Where the threat is a vehicle.** Pedestrian mesh does nothing to a truck. Ram-raid, hostile vehicle and standoff distances are barrier problems with impact ratings and spacing rules — a different product, a different calculation.
- **Where the ground moves or falls.** Rigid panels on unsettled or sloping ground produce either a triangle of daylight under the line or a stepped installation with extra posts, cut panels and packing pieces. Woven fencing tolerates untidy ground; this system does not.
- **Where the standard to satisfy is a safety fence rather than a security fence** — pool barriers, playgrounds, machinery guards. Those codes care about climbing, openings and entrapment in ways a security panel is not designed around, and the local code governs, not the catalogue.

## 6. Gates, corners and the weak-link rule

The fence line is uniform. The openings are not, and that is where a perimeter is defeated.

- Order gates in the same mesh, the same coating class and the same RAL, with hinges, a bottom drop bolt, closers and a lock box quoted on the same line as the fence. Hardware arriving separately from a second supplier is where a mismatched coating and a weaker leaf enter the project — usually discovered in year two, when the gate is rusty and the line is not.
- Gate posts carry a cantilevered leaf in wind. They want the next section up from the line posts and a foundation sized for it, discussed before the concrete is ordered rather than after the hole is dug.
- Corner and strain posts at every change of direction. A 90° corner built from one line post and two clamp bars is where the fence first goes out of plumb.
- Count the openings deliberately. Every gate is a maintenance item and a place where the delay built into the mesh stops existing.

## The five questions that decide the specification

1. **Whom are you stopping, and for how long?** A curious trespasser with nothing, two people with bolt croppers, or someone with a grinder, a plan and a vehicle. Each answer points at a different line item: mesh, topping, height, or detection.
2. **What height is permitted, and what may be added above it?** Planning conditions, aviation obstacle surfaces and highway sight lines settle this before you do.
3. **What are you allowed to build on?** Kerb, slab, paving, soil, rock. This picks the base detail, and the base detail is where identical drawings get different prices.
4. **How far is the site from salt water or winter salt?** That fixes the coating class, and the coating class cannot be changed short of replacing the fence.
5. **Who inspects the line and the topping, and who responds to a breach?** Mesh without detection is a slower gate, not a barrier.

## What to write in the purchase order

A security fence is bought on specification, not on a photograph. Seven lines carry almost all of it:

- **Mesh:** "358 welded panel, 76.2 × 12.7 mm centres, 8.7 mm clear slot, 4.0 mm wire welded at every intersection", plus how the top edge is finished and whether the panel is ribbed.
- **Panels:** width 2.5 m, height 2.0 / 2.4 / 3.0 m, quantity per height.
- **Posts:** section and wall thickness, total length including embedment, spacing at 2.5 m, and separate quantities for line, corner, end and gate posts.
- **Base detail by condition:** cast-in depth and concrete class, chemical anchor diameter and edge distance, or shoe pattern and bolt type — stated per ground condition, not as one line for the whole site.
- **Coating:** pre-galvanized 40–60 g/m² plus polyester powder 60–80 µm, or hot-dip 240 g/m² to EN 10244-2 plus powder, with the RAL number and the test method behind each figure.
- **Topping:** arm angle and length; barbed wire as 2 × 2.5 mm, four-point, 75 mm barb spacing; or blade type BTO-22 with at least 120 g/m² zinc on blade and core — and the brackets, which are the part that makes either of them work.
- **Gate schedule:** opening size, single or double leaf, hardware, matching mesh and coating.

Then one line that saves more money than the seven above: **the loading plan.** Our published figure on this line is about 220 panels in a 40HQ, stacked 30 to a pallet with posts bundled separately. A 2.4 × 2.5 m panel is 6 m², so that is on the order of 1,300 m² of fence in one container — confirm the number for your own panel height and coating before you split an order across two shipments, and check it against the unloading gear your site actually has. Minimum order on the 358 line is 100 m² per specification, standard heights and colours ship about 20 days from deposit, and a 50 m² trial batch can be arranged with a small-lot surcharge.

The last item is the one most often left to the final day, and it decides more projects than any line above: the gap under the fence. Measure it at the low points of the run, not at the posts. Specify a maximum of 50 mm, inspect it before the installation invoice is signed, and photograph the line at hand-over so that when a section is cut three years from now you can prove what was built.', '## 三十秒看完对比

| 系统 | 挂牌网片价 | 真正挡住的是什么 | 网片自重 | 适用位置 | 实际失效方式 |
|---|---|---|---|---|---|
| 358 满焊防攀爬网片，76.2 × 12.7 mm、4.0 mm 丝 | 26 美元 / m² | 攀爬：无处踩、无处抓；剪切：只能上角磨机或液压剪 | 约 9.3 kg/m² | 变电站、数据中心、油库与水厂、监狱、边境哨点 | 沿海项目按内陆涂层下单；网片底部留了通缝 |
| 358 网片配 45° Y 型柱，加装刺绳或刀片刺绳 | 38 美元 / m² | 翻越顶部 | 同上，另加支架 | 机场空侧、高等级周界，以及一定会有人尝试翻墙的位置 | 顶部附件装完不再巡检；4 m 高度仍沿用低矮系统的支架 |
| 868 双丝护栏，8/6/8 结构，50 × 200 mm | 17 美元 / m² | 临时起意翻入的人；网片够硬，推不出洞 | 约 8.4 kg/m² | 厂区边界、学校、物流园区、仓库堆场 | 一架梯子加手动工具即可突破；200 mm 网孔正好落脚 |
| 勾花网（编织菱形网），50 mm × 2.5 mm | 按卷报价 | 单用几乎挡不住什么 | 该规格约 12.5 kg/m² | 球场、二级隔离、畜牧围栏 | 剪断一根丝、拉开一个菱形、跨过去，来年再换一段新网 |
| 电焊网，50 × 50 mm、2.0 mm 丝 | 按片报价 | 基本挡不住 | 轻 | 小区、厂区边界、设备防护 | 2.0 mm 丝是断线钳的活，剪开后网片自己弹开 |
| 在既有围栏顶部加蛇腹形刀片刺绳 BTO-22 | 12 美元 / 盘 | 顶部 450 mm 范围的手和肩 | — | 今年不打算重建、又必须先提升难度的既有周界 | 不用支架、直接绑扎固定，松弛后反倒成了抓手 |

这张表能推出两个结论，而这两个结论都和常见的采购顺序相反。

**采购时争论的差价，并不是真正要紧的那一笔。** 17 美元与 26 美元，网片差 24%；换成 2.4 m 高的围栏，就是每延米 40.80 美元与 62.40 美元的网片差——而立柱、基础、大门、安装，以及施工期间导改交通的费用，两边都要各算一遍。让每个供应商报"成墙后每延米综合单价"，报完就能看出：网片差价不是决策点，立柱截面、基础做法和大门配置才是。

**表里没有任何一款是"挡死"，它们只能延缓。** 358 网片的 4.0 mm 满焊钢丝要上角磨机：几分钟，火光、噪音，现场还得备电池或发电机；50 mm 编织菱形网一把断线钳就够：几秒钟，安静，不用电源。差别全部体现在时间上。而延缓只有在"入侵被探测到、并且有人在这个时间窗口内响应"的前提下才有价值，所以先定探测与响应，再倒推要买几分钟。

## 一、"358"这三个数字规定了什么，又漏掉了什么

这个数字是英寸制的网孔尺寸：3 英寸 × 0.5 英寸，配 8 号丝——公制即 76.2 × 12.7 mm 孔、4.0 mm 丝。立柱截面、涂层等级、网片高度、边口处理，统统不在这三个数字里，每一项都要自己写进规格。

真正决定防攀爬效果的是网孔里的两个细节。

- **净开口比标称数字更小。** 12.7 mm 是丝中心到丝中心的距离，减去 4.0 mm 丝径，手指能伸进去的缝只有 8.7 mm。攀爬时鞋尖需要约 100 mm 才踩得住，手握住一根丝大约需要 25 mm。358 网孔的短边两样都不给，所以一堵做得规整的网片，唯一上去的办法是勾住顶边悬垂着上——比顺着勾花网往上走要慢得多，也显眼得多。
- **网片是焊接的，不是编织的。** 每个交叉点都熔透，剪断一根丝不会像勾花网那样松出一个可以拉开的洞。网片是"整张受力"：剪开一个口，洞口就停在你剪的地方。而这个直径的钢丝也不给手动断线钳让步，入侵者只能改用角磨机或液压剪——慢、吵，还要带电源。

同样标"358"的两张网片，综合造价可以差到一倍，因为这三个数字没写：网片是否冷弯出竖向加强筋、顶边丝头怎么处理、丝上有多少锌、以及用什么把它撑起来。

## 二、网片只是系统的一半

358 网片是刚性整张。它不像编织网可以把荷载横向传给相邻网片，所以每平方米的风压都落到它所连接的那两根立柱上，再传到柱下的地基里。后面大部分规格要求，都是这一条推出来的。

- **立柱。** 网片高 2.4 m 以内用 60 × 60 × 2.5 mm 方管；3.0 m 网片、大门柱、风口地段用 80 × 80 × 3.0 mm。如果结构工程师给出了设计风压，立柱截面与基础应由他签字确认，而不是由网片供应商"照常规"处理。
- **间距。** 标准 2.5 m 中距，与网片同宽。加大间距省柱子，但柱顶挠度随之增加；一推就明显晃动的围栏，既是后期维护问题，也是心理威慑问题。
- **固定。** 40 × 5 mm 扁钢压条配 M8 防盗螺栓（梅花带柱或反牙头）。防盗螺栓的意义在于外侧无法用扳手拆动。要确认压条压在哪一面、螺栓头最后落在哪一侧：粗心的装配方式，会从防护区内侧就能把网片抽下来。
- **柱脚。** 直接现浇预埋、化学锚栓固定在既有混凝土面、或者不能开挖时用底板立柱栓接路缘石。这部分工厂发不了货，也是同一张图纸两份报价差额的主要来源。
- **离地间隙。** 控制在 50 mm 以内。一堵本来合格的防攀爬网片，底部留 150 mm 通缝，就等于把最下面 150 mm 变成剪切区和钻行区——这是交付验收时最常见的缺陷，也是预防成本最低的一项。

## 三、涂层是第十年才揭晓答案的那道题

绝大多数项目只需在两档里选一档。

- **内陆常规档。** 钢丝镀锌 40–60 g/m²，再做聚酯粉末喷涂 60–80 µm，颜色 RAL 6005、7016、9005 或 7035。场地干燥、安装期涂层没有被磕碰的前提下，浮锈一般出现在 15 到 20 年之后。
- **沿海、海洋或撒融雪盐地区。** 加工完成后整体热镀锌 240 g/m²，按 EN 10244-2 检测，再做喷粉。距海水大约 1 km 以内，或者冬季道路会撒盐的地方，就该把这一档写进规格——而且这一档事后无法补做。

把注意力只放在钢丝平面那层锌上，是最容易的一半。涂层实际都是从细节先坏：

- 裁切口和装大门五金时钻的孔，工厂应在包装前用富锌漆补涂；
- 焊点，预镀锌丝在焊接时被烧穿，锌层已经没了；
- 压条下方与网片贴柱的缝隙，雨后积水可以留好几天；
- 底部 300 mm：泥浆飞溅、砂石、割草机，以及十年里每周撞两次同一根柱子的割草机。

要锌层克重（g/m²）并写明检测方法，要粉层厚度（µm）并写明测量方法，要 RAL 编号而不是"绿色""灰色"。只写"热镀锌加喷粉"而没有任何数字，不算规格——而几乎所有低价报价单上写的正是这一句。

## 四、顶部附件：加高时你买到的到底是什么

对网片周界的尝试，多数发生在顶部翻越或底部钻行，从 358 网片正中突破的反而最少，因为那一段需要的工具动静最大。

**支架。** 立柱顶部焊 45° Y 型支架，把附件挑到墙外侧并斜向上，人在顶端会被向外、向下顶开，而不是顺势跨过。2.4 m 或 3.0 m 网片配支架，总高可以做到 3.0–4.2 m。

**支架上的丝或刀片。** 需要工业观感、又要求低维护的场景用刺绳：两股 2 × 2.5 mm，四刺，刺距 75 mm。需要让威慑力从路上就看得清的场景用蛇腹形刀片刺绳：BTO-22，22 mm 刀片、26 mm 间距，2.5 mm 高抗拉芯线，展开直径 450 mm，刀片与芯线锌层均不低于 120 g/m²。刀片那层锌最容易被忘掉，但它决定两个雨季之后这卷刺绳还看起来危不危险——一件锈成橙红色的威慑物，已经不再威慑。

写进规格之前，三条实话：

- 刺绳或刀片刺绳不用支架、只靠绑扎固定在围栏上，松弛之后就是一个抓手。支架不是配件。
- 刀片类附件需要巡检制度和防割手套，而且会让周界上任何一次修补都变成双人作业。部分地区的规划、保险条款或业主安全规程对学校、人行道侧、公共运动场等场所有明确限制——要在网片生产前问清，不要等装完再讨论。
- 带电围栏是另一套系统，有自己的认证、标识、接地和维护责任，应由持有该认证的一方设计与签收，而不是由围栏安装队在现场加两根线。

## 五、358 用错地方的六种情形

- **没有入侵记录、也没有审计要求的边界。** 868 双丝护栏 17 美元 / m²，刚度足够、观感清晰、造价明显更低。如果要求只是"把场地划出来并挡住随手翻入的人"，为没人需要满足的防攀爬几何多付一半价钱，没有依据。
- **一切临时用途。** 施工阶段的周界应该用临时围栏体系：打入式或配重立柱，网片可以整片拆下转到下一个项目。浇筑在混凝土基础里的永久性周界，工程结束时收不回来，拆除是净支出，没有残值。
- **客户真正要的是遮挡。** 这种网片的价值恰恰在于两面通透——采光、监控、巡逻视线，以及不会让一个不明物体落在看不见的院子里。贴上 50% 的 PVC 遮阳板，等于把立柱按开敞网计算的抗风荷载大致翻倍。确实需要遮挡，就把它作为独立一项重新做结构计算。
- **威胁来自车辆。** 行人级网片对卡车不起任何作用。撞入式攻击、恶意车辆与缓冲距离属于护栏问题，有撞击等级与间距规则，是另一个产品、另一套计算。
- **地基会沉降或场地有坡度。** 刚性网片放在未压实的填土或坡地上，结果要么墙下露出一条三角形亮缝，要么做成阶梯式安装，多出立柱、裁切片与调整垫片。编织网能适应粗糙的地形，这套体系不能。
- **该按安全围栏而不是安防围栏来做的场合**——泳池、儿童活动区、设备防护。这些规范关心的是可攀爬性、开口尺寸与卡夹风险，防攀爬网片并不是按这些要求设计的；应以当地规范为准，而不是以产品目录为准。

## 六、大门、转角与短板规律

围栏沿线是均匀的，开口不是。周界就是在开口处被突破的。

- 大门要与围栏同网片、同涂层等级、同 RAL 色号，铰链、底部插销、闭门器、锁箱与围栏一起并成一项报价。五金件单独从第二家采购，是"涂层不匹配"和"门扇强度更低"混进项目的入口——通常在第二年才被发现：门已经锈了，围栏还很好。
- 大门柱承受悬臂门扇在风中的荷载，截面要比沿线立柱升一级，基础也要按此设计；这件事要在下混凝土前谈定，而不是在基坑挖好之后。
- 每一处转向都要设转角柱 / 受力柱。90° 转角只用一根沿线立柱加两组压条，是整条线最先失垂的地方。
- 有意识地控制开口数量。每一扇门都是一项长期维护内容，也是网片买来的那段延缓突然归零的位置。

## 决定规格的五个问题

1. **要挡住谁、挡多久？** 一无所有的闲逛者、两个带断线钳的人，还是带角磨机、有计划、还有车的人。三种答案分别指向不同的项目内容：网片、顶部附件、高度，或者探测。
2. **允许做多高，顶上还能加什么？** 规划条件、机场净空限制面、道路视距，这些会先于你的判断给出上限。
3. **脚下允许怎么做基础？** 路缘石、混凝土板、铺装、素土、岩石。它决定柱脚做法，而柱脚做法正是同一张图纸出现不同报价的原因。
4. **场地离海水或冬季撒盐有多远？** 它决定涂层等级，而涂层等级除了整片换掉，事后改不了。
5. **谁巡检网线和顶部附件，入侵被发现后谁去处理？** 没有探测的网片，只是一扇慢一点的门，不是屏障。

## 采购合同里该写清的七行

安防围栏是靠规格买到的，不是靠一张效果图买到的。下面七行覆盖了绝大部分争议来源：

- **网片规格：** "358 焊接网片，网孔 76.2 × 12.7 mm（中距），净开口 8.7 mm，丝径 4.0 mm，逐点满焊"，并写明顶边处理方式、是否带竖向加强筋。
- **网片尺寸：** 宽 2.5 m，高 2.0 / 2.4 / 3.0 m，按高度分别给数量。
- **立柱：** 截面与壁厚、总长（含埋深）、间距 2.5 m，以及沿线柱、转角柱、端柱、大门柱各自的数量。
- **按工况分列柱脚做法：** 预埋深度与混凝土等级，或化学锚栓直径与边距，或底板型式与螺栓规格——按不同地面条件分别写，不要整段周界一句带过。
- **涂层：** 预镀锌 40–60 g/m² + 聚酯喷粉 60–80 µm，或热镀锌 240 g/m²（EN 10244-2）+ 喷粉；写 RAL 编号，并写明每项数字对应的检测方法。
- **顶部附件：** 支架角度与挑出长度；刺绳按 2 × 2.5 mm、四点、刺距 75 mm；或刀片型式 BTO-22，刀片与芯线锌层不低于 120 g/m²——并把支架写进去，它才是让前两者真正起作用的那一项。
- **大门清单：** 洞口尺寸、单开或双开、五金配置，网片与涂层与围栏一致。

再加一行，比上面七行都更省钱：**装柜方案。** 本系列公布的口径是 40HQ 约装 220 片，每托盘 30 片，立柱单独打捆。2.4 × 2.5 m 的网片一张 6 m²，也就是一个集装箱大约 1,300 m² 围栏——拆成两批发运之前，请按你自己的网片高度和涂层向工厂复核这个数字，并核对工地实际的卸货能力。358 系列起订量 100 m² / 规格，常规高度与颜色定金到账后约 20 天发货，50 m² 的试单可加小批量费用安排。

最后这一项最常被留到交付最后一天，但它决定的项目比上面任何一行都多：网片底下的缝隙。请在沿线的低点量，不要在立柱旁量。把上限写成 50 mm，在安装尾款签字前逐段检查，并在交付时对整条线拍照留档——这样三年后某一段被剪开时，你能证明当初交付的是什么。', '/images/blog/358-anti-climb-fence-guide.jpg', 'published', '2026-12-24 01:00:00', '358 Anti-Climb Fence: Specs, Costs and Trade-offs', '358 防攀爬护栏网：规格、造价与六用场景', '358 fence, 358 anti climb fence, anti climb mesh, 76.2 x 12.7 mesh, high security fence panel, perimeter security fence', '358护栏网, 358防攀爬护栏, 防攀爬网片, 高安全围栏, 周界安防围栏, 刀片刺绳', '358 anti-climb fence read from the outside in: 8.7 mm clear slot, post sections, inland versus coastal coatings, toppings, gates and the purchase-order lines.', '358 防攀爬护栏网从外往里读：8.7 mm 净开口、立柱与柱脚、内陆与沿海两档涂层、刺绳与刀片刺绳、大门清单，以及采购合同该写清的七行。', '2026-12-24 01:00:00', '2026-12-24 01:00:00'
WHERE NOT EXISTS (SELECT 1 FROM blog_posts WHERE slug = '358-anti-climb-fence-guide');

COMMIT;

-- 验收：应数 1、状态 published、四语正文长度与封面路径
SELECT slug, status, category_slug, length(content_en), length(content_zh), length(content_vi), length(content_th), cover_image
  FROM blog_posts WHERE slug = '358-anti-climb-fence-guide';
