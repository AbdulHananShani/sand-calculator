// Calculator categories: one landing page per category for navigation and SEO.
// Tool URLs stay flat under /calculators/<slug>; category pages live under
// /categories/<slug> and link down to their tools.

export const categories = [
  {
    slug: 'sand-calculators',
    name: 'Sand Calculators',
    shortName: 'Sand',
    icon: 'Layers',
    intro: 'Cubic yards, US tons, and 50 lb bags for every common sand job — yards, pavers, pools, sandboxes, arenas, and more.',
    description: `Sand is sold three ways in the US — by the cubic yard, by the ton, and by the 50 lb bag — and the right amount depends on the job: a 1 inch bedding layer under pavers, 2 to 3 inches under an above-ground pool, 8 to 12 inches in a sandbox, or a 1/4 inch leveling pass over a lawn. These sand calculators convert your dimensions into order quantities using the density of the actual sand type, because a cubic yard of play sand (about 1.28 US tons) does not weigh the same as a cubic yard of fill sand (about 1.49 tons). Start with the general sand calculator for a simple rectangle, or pick the specialist tool for your project so depth guidance, compaction allowance, and bag counts match the job.`,
    guideHeading: 'How to estimate sand for any project',
    guide: [
      'Measure the area in feet and the finished depth in inches. Volume in cubic feet is length × width × depth ÷ 12; divide by 27 for cubic yards.',
      'Add 5–10% for waste, compaction, and uneven ground. Bedding, arena footing, and fill compact the most; a sandbox top-up needs almost no allowance.',
      'Convert with the right density: typical dry sand is about 100 lb per cubic foot (1.35 US tons per cubic yard, roughly 54 bags of 50 lb). Wet sand weighs more without covering more area, so order by volume when you can.',
    ],
    faqs: [
      { question: 'How much sand do I need for 100 square feet?', answer: 'At 1 inch deep, 100 sq ft needs about 0.31 cubic yards (roughly 0.42 US tons or 17 bags of 50 lb). At 2 inches, double it to about 0.62 cubic yards. Add 10% for waste and compaction on most jobs.' },
      { question: 'Should I buy sand by the ton, yard, or bag?', answer: 'Bags suit small jobs and exact top-ups. Past roughly half a cubic yard (about 27 bags), bulk delivery by the cubic yard is usually much cheaper. If your supplier sells by the ton, confirm their pounds-per-yard figure, because moisture changes the weight.' },
      { question: 'Which sand calculator should I use?', answer: 'Use the specialist calculator for your project — pavers, pool, sandbox, arena, leveling, polymeric joints — because each applies the right depth and density. Use the general yards calculator for a plain rectangular area, and the sand weight calculator to convert an existing volume to tons.' },
    ],
  },
  {
    slug: 'aggregate-and-stone-calculators',
    name: 'Aggregate & Stone Calculators',
    shortName: 'Aggregates & Stone',
    icon: 'Mountain',
    intro: 'Aggregate, gravel, crushed stone, drainage rock, and paver base in cubic yards, US tons, and truckloads.',
    description: `Aggregate is the backbone of driveways, paver patios, French drains, and retaining walls — but "a yard of stone" can mean anything from clean #57 crushed stone at about 1.35 US tons per cubic yard to crusher run with fines at about 1.5 tons, and the two behave oppositely: clean stone drains, crusher run compacts. These calculators separate the materials, apply compaction and waste allowances, and convert finished dimensions into the cubic yards and tons your quarry or landscape supplier actually sells. Pick the aggregate calculator for a general estimate with a material picker, or the specialist tool for drainage trenches, paver base depth, and decorative gravel.`,
    guideHeading: 'Clean stone vs crusher run: pick before you calculate',
    guide: [
      'Clean, washed stone (#57, pea gravel, drainage rock) has no fines, so water moves through it. Use it for French drains, wall backfill, and decorative beds — never as a compacted base.',
      'Crusher run, road base, and #411 contain stone dust that locks together under a plate compactor. Use them for driveway and paver bases, and add 10–15% because the layer compacts below its loose depth.',
      'Order by the ton for base work and confirm the supplier density: a cubic yard of clean #57 is roughly 2,700 lb, while crusher run is closer to 3,000 lb, so the same truckload covers different areas.',
    ],
    faqs: [
      { question: 'How many tons of aggregate are in a cubic yard?', answer: 'About 1.35 US tons for clean #57 crushed stone or pea gravel, and about 1.5 tons for crusher run or road base. Moisture and local rock type move the figure, so confirm with your supplier before a large order.' },
      { question: 'How deep should a gravel driveway base be?', answer: 'Most residential driveways use 4–6 inches of compacted crusher run or road base, sometimes with a cleaner stone top layer. Soft or wet subgrade needs more depth and often geotextile fabric.' },
      { question: 'What stone goes in a French drain?', answer: 'Clean, washed 3/4 inch stone such as #57, with no fines, wrapped in filter fabric around a perforated pipe. Crusher run would clog the drain because its dust fills the voids water needs.' },
    ],
  },
  {
    slug: 'soil-and-landscaping-calculators',
    name: 'Soil & Landscaping Calculators',
    shortName: 'Soil & Landscaping',
    icon: 'Shovel',
    intro: 'Dirt, fill dirt, topsoil, and mulch in cubic yards, tons, and bags — with settling and moisture handled honestly.',
    description: `Soil and mulch estimates go wrong in two predictable ways: loose material settles 10–20% after spreading and rain, and wet soil can weigh several hundred pounds more per cubic yard than dry soil, which matters for truck payloads even when the volume is right. These calculators convert bed, yard, and grading dimensions into cubic yards with a settling allowance, then into tons and bag equivalents using transparent dry, moist, and wet densities. Use fill dirt for raising and grading, screened topsoil where grass and plants will grow, and mulch at 2–3 inches for weed suppression without burying plant crowns.`,
    guideHeading: 'Fill, topsoil, or mulch: which layer goes where',
    guide: [
      'Raise low ground with fill dirt or fill sand and compact it in layers; it is cheap and firm but has almost no nutrients.',
      'Finish with 3–6 inches of screened topsoil where lawn or planting beds will grow, and order 10–15% extra for settling.',
      'Mulch garden beds 2–3 inches deep, keeping it a few inches away from trunks and stems. One cubic yard covers about 108 sq ft at 3 inches.',
    ],
    faqs: [
      { question: 'How much does a cubic yard of topsoil weigh?', answer: 'About 2,000 lb dry and screened, around 2,200 lb for a typical moist delivery, and up to about 2,700 lb wet after rain. That range decides how much a pickup can legally carry.' },
      { question: 'How much area does a cubic yard of mulch cover?', answer: 'About 162 sq ft at 2 inches deep, 108 sq ft at 3 inches, and 81 sq ft at 4 inches, before settling. Most beds need a 2–3 inch layer.' },
      { question: 'Can I use fill dirt instead of topsoil for a lawn?', answer: 'Only as the base layer. Fill dirt compacts hard and lacks nutrients and organic matter, so grass struggles in it. Raise with fill, then add a few inches of screened topsoil on top.' },
    ],
  },
  {
    slug: 'cement-and-masonry-calculators',
    name: 'Cement & Masonry Calculators',
    shortName: 'Cement & Masonry',
    icon: 'BrickWall',
    intro: 'Cement bags, mortar sand, and concrete mix quantities from your volume, brick count, and mix ratio.',
    description: `Cement is an ingredient, not a finished material: a 94 lb bag of Portland cement becomes mortar with sand, or concrete with sand, gravel, and water, and the mix ratio decides how far each bag goes. These calculators work from slab dimensions, mortar volume, or brick count to the bags of cement, cubic feet of sand, and gravel you need to order, using dry-volume factors that account for voids between aggregate particles. They are estimating tools for ordering materials, not structural mix designs — foundations, driveways, and load-bearing work should follow local code and your ready-mix supplier specification.`,
    guideHeading: 'Cement, mortar, and concrete are not the same thing',
    guide: [
      'Cement is the powder binder, sold in 94 lb bags in the US. One bag is about 1 cubic foot of loose cement.',
      'Mortar is cement plus sand (commonly 1:4) for laying brick and block and for render. It is not a substitute for concrete.',
      'Concrete is cement plus sand plus gravel (commonly 1:2:4 by volume for general work). Dry ingredients occupy about 1.54 times the finished concrete volume, which is why ordering math looks larger than the slab.',
    ],
    faqs: [
      { question: 'How many 94 lb bags of cement are in a cubic yard of concrete?', answer: 'For a nominal 1:2:4 mix, roughly 6–7 bags per cubic yard of finished concrete, plus about 0.44 cubic yards of sand and 0.88 cubic yards of gravel. Exact figures depend on the mix design and aggregate grading.' },
      { question: 'How much mortar do I need for 1,000 bricks?', answer: 'About 8–10 cubic feet of mortar for standard modular bricks with 3/8 inch joints, depending on brick size and waste. At a 1:4 mix that is roughly 3 bags of cement and about 850 lb of mortar sand before waste.' },
      { question: 'What is the difference between cement and concrete?', answer: 'Cement is the binder powder. Concrete is the finished mix of cement, sand, gravel, and water. Ordering "cement" when you mean ready-mix concrete is the most common estimating mistake on small jobs.' },
    ],
  },
  {
    slug: 'lawn-calculators',
    name: 'Lawn Calculators',
    shortName: 'Lawn',
    icon: 'Sprout',
    intro: 'Grass seed, sod pallets and pieces, and fertilizer by nitrogen rate for your exact lawn area.',
    description: `Lawn materials are dosed by area, not depth: seed in pounds per 1,000 square feet, fertilizer in pounds of nitrogen per 1,000 square feet, and sod by the pallet. Rates vary more than most people expect — Kentucky bluegrass seed goes down at 2–3 lb per 1,000 sq ft while tall fescue needs 8–10 lb, and a fertilizer bag that is 24% nitrogen needs less than half the product of a 10% bag to deliver the same feeding. These calculators apply the rate on your bag label to your measured lawn area, add waste allowances for sod cuts, and convert everything into pounds, bags, pieces, and pallets to order.`,
    guideHeading: 'Measure the lawn first, then apply the label rate',
    guide: [
      'Measure only the grass area in square feet, subtracting beds, patios, and driveways. Every lawn rate is quoted per 1,000 sq ft.',
      'Seed by species: small-seeded bluegrass needs far fewer pounds than large-seeded fescue. Overseeding uses about half the new-lawn rate, and the bag label overrides any chart.',
      'Fertilize by nitrogen, not product weight: pounds of product per 1,000 sq ft = target nitrogen ÷ (bag N% ÷ 100). Do not exceed about 1 lb of fast-release nitrogen per 1,000 sq ft in one application.',
    ],
    faqs: [
      { question: 'How much grass seed do I need for 5,000 square feet?', answer: 'At new-lawn rates: about 35–50 lb of tall fescue, 35–40 lb of perennial ryegrass, or 10–15 lb of Kentucky bluegrass. Overseeding the same lawn takes roughly half. Always follow the rate printed on your seed bag.' },
      { question: 'How many square feet does a pallet of sod cover?', answer: 'Usually 400–500 sq ft per pallet, with 450 sq ft common, but farms vary — confirm your supplier figure before ordering. Add 5% waste for a rectangular lawn and 10% for curves and cuts.' },
      { question: 'How much fertilizer do I need for 5,000 square feet?', answer: 'For 1 lb of nitrogen per 1,000 sq ft with a 24% nitrogen bag: 1 ÷ 0.24 = 4.17 lb of product per 1,000 sq ft, so about 21 lb total. A 10% nitrogen product would need 50 lb for the same feeding.' },
    ],
  },
];

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
