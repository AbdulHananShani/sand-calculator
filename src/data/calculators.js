// ============================================================
// FILE: src/data/calculators.js
// PURPOSE: Central metadata store for all 10 sand calculators.
//          Contains ONLY serializable data (no functions).
//          Formulas are handled inside each calculator component.
// PLACEMENT: src/data/calculators.js (REPLACE existing file)
// ============================================================

import { expansionCalculators } from './expansionCalculators';

export { categories, categoryBySlug } from './categories';

const baseCalculators = [

  // ── 1. Sand for Yards ──────────────────────────────────
  {
    slug: 'sand-calculator-for-yards',
    name: 'Sand Calculator for Yards',
    icon: 'Layers',
    intro: 'Calculate cubic yards of sand needed for any landscaping or construction project.',
    description: `Accurately estimating sand quantity in cubic yards is essential for landscaping,
    grading, and construction projects. Our sand calculator for yards uses the standard volume
    formula — length multiplied by width multiplied by depth — to estimate the amount of
    sand required. Whether you are working on a yard leveling project, a garden bed, or a
    construction site, knowing the precise cubic yards of sand prevents over-ordering and reduces
    material waste. Typical dry sand weighs about 100 lb per cubic foot (about 1.35 US tons per cubic yard), varying with
    moisture content and grain size. Use this sand yardage calculator to plan your bulk sand
    purchase with confidence and avoid costly project delays.`,
    inputs: [
      { id: 'length', label: 'Length', placeholder: 'e.g. 20 (feet) — the longest side of your area', unit: 'ft' },
      { id: 'width',  label: 'Width',  placeholder: 'e.g. 15 (feet) — the shorter side of your area', unit: 'ft' },
      { id: 'depth',  label: 'Depth',  placeholder: 'e.g. 4 (inches) — how deep the sand layer should be', unit: 'in' },
    ],
  },

  // ── 2. Sand for Pavers ─────────────────────────────────
  {
    slug: 'sand-calculator-for-pavers',
    name: 'Sand Calculator for Pavers',
    icon: 'Grid3x3',
    intro: 'Find the precise amount of bedding sand required under pavers for a stable, level surface.',
    description: `Installing pavers correctly requires a precise layer of bedding sand — typically
    1 inch deep — beneath each paver to ensure a level, stable, and long-lasting surface. Our
    sand calculator for pavers estimates the volume and weight of coarse sand needed based
    on the total paver area and desired sand bed depth. Proper sand bedding prevents paver
    shifting, cracking, and uneven settling over time. Whether you are laying a patio, driveway,
    pathway, or pool deck with concrete or natural stone pavers, this calculator ensures you
    purchase the correct amount of bedding sand. Input your project dimensions and get instant
    results in cubic feet, cubic yards, US tons, and 50 lb bags.`,
    inputs: [
      { id: 'area',  label: 'Paver Area',       placeholder: 'e.g. 200 (sq ft) — total area to be paved', unit: 'ft²' },
      { id: 'depth', label: 'Sand Bed Depth',   placeholder: 'e.g. 1 (inch) — typically 1 inch for pavers', unit: 'in' },
    ],
  },

  // ── 3. Sand for Aquarium ───────────────────────────────
  {
    slug: 'sand-calculator-for-aquarium',
    name: 'Sand Calculator for Aquarium',
    icon: 'Fish',
    intro: 'Calculate the pounds of aquarium sand needed for a perfect substrate depth in your fish tank.',
    description: `Choosing the right amount of aquarium sand substrate is critical for the health
    of your fish, plants, and beneficial bacteria colonies. Our aquarium sand calculator helps
    you estimate the pounds of sand needed based on your tank dimensions and desired
    substrate depth. A substrate depth of 1 to 2 inches suits most freshwater community tanks,
    while planted tanks and saltwater reef tanks often require 3 to 4 inches for proper root
    growth and biological filtration. Fine-grain sand is preferred for bottom-dwelling fish like
    corydoras and jawfish. Use this fish tank sand calculator to avoid cloudiness from excess
    sand and ensure optimal water circulation through your aquarium substrate.`,
    inputs: [
      { id: 'length', label: 'Tank Length',     placeholder: 'e.g. 48 (inches) — inner length of your tank', unit: 'in' },
      { id: 'width',  label: 'Tank Width',      placeholder: 'e.g. 13 (inches) — inner width of your tank', unit: 'in' },
      { id: 'depth',  label: 'Substrate Depth', placeholder: 'e.g. 2 (inches) — 1-2in for fish, 3-4in for plants', unit: 'in' },
    ],
  },

  // ── 4. Sand for Pool ───────────────────────────────────
  {
    slug: 'sand-calculator-for-pool',
    name: 'Sand Calculator for Pool',
    icon: 'Waves',
    intro: 'Estimate the sand needed for pool base leveling or pool filter media replacement.',
    description: `Sand plays two critical roles in pool construction and maintenance: as a
    compacted base layer beneath an above-ground pool liner, and as filter media inside a
    sand filter system. Our pool sand calculator covers both use cases. For pool base sand,
    a 2 to 3 inch compacted layer of mason sand protects the liner from punctures and creates
    a smooth, comfortable pool floor. For pool filter sand, the standard replacement is number
    20 silica sand, with most residential filters requiring 50 to 600 pounds depending on filter
    tank diameter. Enter your pool dimensions and sand depth to get precise quantities in
    cubic yards and pounds for your next pool project or filter maintenance.`,
    inputs: [
      { id: 'length', label: 'Pool Length',      placeholder: 'e.g. 24 (feet) — outer length of pool base area', unit: 'ft' },
      { id: 'width',  label: 'Pool Width',       placeholder: 'e.g. 12 (feet) — outer width of pool base area', unit: 'ft' },
      { id: 'depth',  label: 'Sand Layer Depth', placeholder: 'e.g. 2 (inches) — typically 2-3 inches for pool base', unit: 'in' },
    ],
  },

  // ── 5. Sand for Sandbox ────────────────────────────────
  {
    slug: 'sand-calculator-for-sandbox',
    name: 'Sandbox Sand Calculator — Play Sand Bags',
    icon: 'Castle',
    intro: 'Play sand calculator: find out how many 50 lb bags of play sand you need to fill your sandbox to the right depth.',
    description: `Filling a sandbox with the right amount of play sand ensures a safe, fun, and
    comfortable play experience for children. Our sandbox sand calculator estimates the
    volume and number of 50-pound bags of play sand required based on your sandbox dimensions
    and desired fill depth. Most experts recommend filling a sandbox to about one-third to
    one-half of its total depth for safe and enjoyable play. Washed, fine-grain play sand is
    the safest option for children sandboxes as it is free of sharp edges and harmful
    contaminants. Use this sandbox sand estimator to purchase just the right amount of play
    sand without over-buying or leaving the sandbox too shallow for digging and building.`,
    inputs: [
      { id: 'length', label: 'Sandbox Length',   placeholder: 'e.g. 6 (feet) — inner length of sandbox', unit: 'ft' },
      { id: 'width',  label: 'Sandbox Width',    placeholder: 'e.g. 4 (feet) — inner width of sandbox', unit: 'ft' },
      { id: 'depth',  label: 'Sand Fill Depth',  placeholder: 'e.g. 8 (inches) — typically 8-12 inches for kids', unit: 'in' },
    ],
    guide: {
      heading: 'How many bags of play sand for a sandbox?',
      formula: 'Cubic feet = length (ft) × width (ft) × depth (in) ÷ 12. Pounds = cubic feet × 95 (play sand density). 50 lb bags = pounds ÷ 50, rounded up.',
      example: 'A 6 × 4 ft sandbox filled 8 inches deep: 6 × 4 × 8 ÷ 12 = 16.0 cubic feet. At 95 lb per cubic foot that is 1,520 lb of play sand, so 31 bags of 50 lb. Add one spare bag if the sandbox walls bow outward or you want a top-up after settling.',
      tableTitle: 'Play sand bags by sandbox size (8 inch fill depth)',
      tableHead: ['Sandbox size', 'Cubic feet', 'Pounds', '50 lb bags'],
      tableRows: [
        ['4 × 4 ft', '10.7', '1,013', '21'],
        ['5 × 5 ft', '16.7', '1,583', '32'],
        ['6 × 4 ft', '16.0', '1,520', '31'],
        ['8 × 8 ft', '42.7', '4,053', '82'],
      ],
      tableNote: 'For a 6 × 4 ft sandbox, depth changes the count fast: 6 inches needs 23 bags, 10 inches needs 38 bags, and 12 inches needs 46 bags. Measure the inside dimensions, not the outside frame.',
      faqs: [
        { question: 'How deep should sand be in a sandbox?', answer: 'About 8 to 12 inches suits most children: deep enough to dig and build, shallow enough to rake and cover easily. Fill to roughly one-third to one-half of the sandbox wall height so sand stays inside during play.' },
        { question: 'How many 50 lb bags of play sand fill a 6 × 4 ft sandbox?', answer: 'At an 8 inch fill depth, about 31 bags (16 cubic feet, roughly 1,520 lb). At 6 inches it drops to 23 bags; at 12 inches it rises to 46 bags.' },
        { question: 'Play sand or mason sand for a sandbox?', answer: 'Washed play sand is the safer choice for children because it is screened for sharp edges and contaminants. Mason sand is fine and clean but is not specifically made or tested for children\'s play.' },
        { question: 'Should I buy bags or bulk play sand?', answer: 'Bags suit most home sandboxes and are easy to transport and store. Once you pass roughly 80 bags (an 8 × 8 ft sandbox at 8 inches), ask a local supplier for a bulk cubic-yard price — it is often cheaper, if you can move it.' },
      ],
    },
  },

  // ── 6. Sand for Artificial Grass ──────────────────────
  {
    slug: 'sand-calculator-for-artificial-grass',
    name: 'Sand Calculator for Artificial Grass',
    icon: 'TreePine',
    intro: 'Calculate pounds of silica sand infill needed to stabilize and weigh down artificial turf.',
    description: `Silica sand infill is an essential component of a professional artificial grass
    installation. It weighs down the turf, keeps the fibers upright, provides stability underfoot,
    and improves drainage performance. Our artificial grass sand calculator estimates the
    pounds of silica sand infill required based on your lawn area and the recommended infill
    rate. Many artificial turf manufacturers recommend about 1 lb of sand per square foot
    of artificial grass; always follow your turf product's specification. Rounded, washed silica sand with a grain size of 0.3 to 0.8mm is the
    industry standard for artificial turf infill. Use this calculator before purchasing infill
    sand to ensure your synthetic lawn looks natural, performs well, and lasts for years.`,
    inputs: [
      { id: 'area', label: 'Turf Area',    placeholder: 'e.g. 500 (sq ft) — total artificial grass area', unit: 'ft²' },
      { id: 'rate', label: 'Infill Rate',  placeholder: 'e.g. 1 (lb/sq ft) — manufacturer recommended rate', unit: 'lb/ft²' },
    ],
  },

  // ── 7. Sand for Brickwork ──────────────────────────────
  {
    slug: 'sand-calculator-for-brickwork',
    name: 'Sand Calculator for Brickwork',
    icon: 'BrickWall',
    intro: 'Estimate the US tons of sharp sand required for mortar in brick laying projects.',
    description: `Calculating the correct amount of sand for brickwork mortar is essential to
    avoid multiple trips to the supplier and keep your bricklaying project on schedule.
    Our brickwork sand calculator estimates the volume of sharp sand needed based on the number
    of bricks and the standard mortar mix ratio. A standard mortar mix for brickwork uses a
    1:4 ratio of cement to sharp sand by volume. On average, approximately 1 metric tonne (about 2,200 lb) of sand is
    required per 1,000 bricks laid using a 3/8 inch mortar joint. Whether you are building a
    garden wall, house extension, or retaining wall, use this brick mortar sand calculator to
    accurately plan your material quantities and reduce waste on site.`,
    inputs: [
      { id: 'bricks', label: 'Number of Bricks',          placeholder: 'e.g. 500 — total bricks to be laid', unit: 'bricks' },
      { id: 'joint',  label: 'Mortar Joint Thickness',    placeholder: 'e.g. 10 (mm) — standard 3/8 in joint is about 10mm', unit: 'mm' },
    ],
  },

  // ── 8. Sand for Circles ────────────────────────────────
  {
    slug: 'sand-calculator-for-circles',
    name: 'Sand Calculator for Circles',
    icon: 'Circle',
    intro: 'Calculate sand volume for circular areas like round patios, fire pits, or garden beds.',
    description: `Circular and curved landscaping features require a different calculation approach
    than rectangular areas. Our circular sand calculator uses the standard circle area formula
    — pi multiplied by radius squared — to accurately determine the volume of sand needed for
    round patios, circular garden beds, fire pit bases, round sandboxes, or any other
    circular project area. Accurately calculating sand for circular areas prevents under-ordering
    which causes project delays or over-ordering which wastes money. Enter the diameter or
    radius of your circular area and the required sand depth to instantly get results in cubic
    feet, cubic yards, and weight in US tons and pounds.`,
    inputs: [
      { id: 'diameter', label: 'Circle Diameter', placeholder: 'e.g. 10 (feet) — measure across the widest point', unit: 'ft' },
      { id: 'depth',    label: 'Sand Depth',      placeholder: 'e.g. 3 (inches) — how deep the sand layer should be', unit: 'in' },
    ],
  },

  // ── 9. Sand for Mixing with Cement ────────────────────
  {
    slug: 'sand-calculator-for-mixing-with-cement',
    name: 'Sand Calculator for Mixing with Cement',
    icon: 'FlaskConical',
    intro: 'Calculate sand and cement quantities for mortar or render based on your chosen mix ratio.',
    description: `Getting the sand-to-cement ratio right is fundamental to producing strong,
    durable mortar for plastering, rendering, or general masonry work. Our sand and cement
    calculator estimates the quantities of both sharp sand and cement needed based on
    your total mortar volume requirement and chosen mix ratio. Common mortar mix ratios include
    3:1 (strong structural mortar), 4:1 (general purpose brickwork mortar), and 5:1 (pointing
    and rendering). Using the correct sand-cement ratio ensures proper workability, adhesion,
    and compressive strength of the finished mortar. This calculator is ideal for plasterers,
    bricklayers, and DIY builders who want accurate material quantities before starting any
    cement and sand mixing project.`,
    inputs: [
      { id: 'volume', label: 'Total Mortar Volume', placeholder: 'e.g. 10 (cubic feet) — total mortar needed', unit: 'ft³' },
      { id: 'ratio',  label: 'Sand:Cement Ratio',   placeholder: 'e.g. 4 — enter the sand part only (e.g. 4 for 4:1 mix)', unit: ':1' },
    ],
  },

  // ── 10. Sand for Concrete ──────────────────────────────
  {
    slug: 'sand-calculator-for-concrete',
    name: 'Sand Calculator for Concrete',
    icon: 'HardHat',
    intro: 'Compute the fine aggregate sand quantity needed for concrete mixing by volume or weight.',
    description: `Sand, or fine aggregate, is a critical component of concrete mix that fills
    the voids between coarse aggregate particles and improves workability and density. Our
    concrete sand calculator estimates the amount of fine aggregate sand required based
    on your concrete volume and mix design. A standard C20 concrete mix uses a 1:2:4 ratio
    of cement, sand, and gravel, while a stronger C25 mix uses 1:1.5:3. The correct proportion
    of sand in concrete prevents cracking, improves strength, and ensures a smooth finish.
    Whether you are mixing concrete for a foundation, driveway, slab, or column, use this
    sand for concrete calculator to accurately estimate your fine aggregate requirements
    before ordering.`,
    inputs: [
      { id: 'length',    label: 'Slab Length',     placeholder: 'e.g. 10 (feet) — length of the concrete area', unit: 'ft' },
      { id: 'width',     label: 'Slab Width',      placeholder: 'e.g. 8 (feet) — width of the concrete area', unit: 'ft' },
      { id: 'thickness', label: 'Slab Thickness',  placeholder: 'e.g. 4 (inches) — typical slab is 4 inches thick', unit: 'in' },
      { id: 'ratio',     label: 'Sand Part in Mix', placeholder: 'e.g. 2 — for 1:2:4 mix enter 2 for sand part', unit: 'parts' },
    ],
    guide: {
      heading: 'How much sand do you need for concrete?',
      formula: 'Concrete volume (ft³) = length × width × thickness (in) ÷ 12. Sand volume = concrete volume × sand part ÷ (1 + sand part + gravel part), where gravel is twice the sand part in this calculator (for example 1:2:4). Sand weight = sand ft³ × 105 lb for concrete sand.',
      example: 'A 10 × 8 ft slab, 4 inches thick, in a 1:2:4 mix: concrete volume is 10 × 8 × 4 ÷ 12 = 26.67 cubic feet. Sand is 2 of 7 total parts, so 7.62 cubic feet (0.282 cubic yards), weighing about 800 lb or 0.40 US tons. Order a little extra for waste, spillage, and uneven subgrade — 5 to 10% is typical for small pours.',
      tableTitle: 'Sand for a 10 × 8 ft, 4 inch slab by mix ratio',
      tableHead: ['Mix (cement:sand:gravel)', 'Sand (ft³)', 'Sand (yd³)', 'Sand weight'],
      tableRows: [
        ['1:1.5:3 (stronger)', '7.27', '0.269', '764 lb (0.38 tons)'],
        ['1:2:4 (general purpose)', '7.62', '0.282', '800 lb (0.40 tons)'],
        ['1:3:6 (lean / blinding)', '8.00', '0.296', '840 lb (0.42 tons)'],
      ],
      tableNote: 'These are nominal volumetric proportions for estimating materials, not a structural mix design. For foundations, driveways, or anything load-bearing, follow your local code and the mix design or ready-mix supplier specification.',
      faqs: [
        { question: 'What sand is used for concrete?', answer: 'Concrete sand — a coarse, washed, well-graded fine aggregate (ASTM C33 in the US) — is the standard. Fine mason sand makes weaker, shrink-prone concrete and should be kept to non-structural decorative work.' },
        { question: 'How much sand for a 10 × 8 ft concrete slab?', answer: 'At 4 inches thick in a 1:2:4 mix, about 7.62 cubic feet of sand (0.282 cubic yards, roughly 800 lb). A 6 inch slab of the same size needs about half as much again.' },
        { question: 'Does this calculator include waste?', answer: 'No — it gives the net in-place quantity. Add 5 to 10% when ordering to cover spillage, over-excavation, and uneven ground, especially on small DIY pours.' },
        { question: 'Bags or bulk sand for concrete?', answer: 'Below about half a cubic yard, 50 lb bags are convenient (800 lb is 16 bags). For a full cubic yard of sand or more, bulk delivery by the ton or cubic yard is usually much cheaper per pound.' },
      ],
    },
  },


  // ── 11. Polymeric Sand ─────────────────────────────────
  {
    slug: 'polymeric-sand-calculator',
    name: 'Polymeric Sand Calculator',
    icon: 'Grid3x3',
    intro: 'Calculate how many 50 lb bags of polymeric sand you need for paver joints, based on patio area, paver size, joint width, and joint depth.',
    description: `Polymeric sand only fills the joints between pavers, so the amount you need depends on joint volume — not patio area alone. Small pavers and wide joints can need three times as much sand per square foot as large slabs with narrow joints. This polymeric sand calculator works out the joint share of your surface from paver length, width, and joint width, multiplies it by area and fill depth, and converts the result to pounds and 50 lb bags with a 10% allowance for sweeping and settling. As a rough guide, narrow 1/8 inch joints on standard pavers use about 0.6 lb per square foot (one 50 lb bag covers roughly 65–85 sq ft), while 1/4 inch joints use about 1.2 lb per square foot. Always follow your product label for joint depth, weather window, and watering steps, and use bedding sand — not polymeric sand — for the layer under the pavers.`,
    inputs: [
      { id: 'area', label: 'Patio Area', placeholder: 'e.g. 300 (sq ft) — total paved area', unit: 'ft²' },
      { id: 'paverLength', label: 'Paver Length', placeholder: 'e.g. 9 (inches)', unit: 'in' },
      { id: 'paverWidth', label: 'Paver Width', placeholder: 'e.g. 6 (inches)', unit: 'in' },
      { id: 'jointWidth', label: 'Joint Width', placeholder: 'e.g. 0.125 for 1/8 inch joints', unit: 'in' },
      { id: 'jointDepth', label: 'Joint Fill Depth', placeholder: 'e.g. 2.25 (inches) — paver thickness minus 1/8 in', unit: 'in' },
    ],
  },

  // ── 12. Sand Weight ────────────────────────────────────
  {
    slug: 'sand-weight-calculator',
    name: 'Sand Weight Calculator',
    icon: 'Layers',
    intro: 'Convert cubic yards of sand to US tons, pounds, and 50 lb bags using the density of your sand type.',
    description: `A cubic yard of typical dry sand weighs about 2,700 lb, or 1.35 US tons, at a density of 100 lb per cubic foot. That single conversion answers most sand weight questions: multiply cubic yards by 1.35 for tons, or divide tons by 1.35 to get cubic yards (one ton is about 0.74 cubic yards). The catch is moisture and grade — fine mason sand is closer to 1.28 tons per cubic yard, coarse concrete sand about 1.42, damp stockpile sand about 1.49, and saturated wet sand up to 1.62 tons per cubic yard. This sand weight calculator lets you pick the sand type so the cubic yards to tons conversion matches what your supplier loads and what your truck or trailer can legally carry. If you are ordering by the ton after heavy rain, part of that weight is water, so buying by volume can be the safer comparison.`,
    inputs: [
      { id: 'cubicYards', label: 'Sand Volume', placeholder: 'e.g. 2 (cubic yards)', unit: 'yd³' },
    ],
  },

  // ── 13. Leveling Sand ──────────────────────────────────
  {
    slug: 'leveling-sand-calculator',
    name: 'Leveling Sand Calculator',
    icon: 'TreePine',
    intro: 'Calculate cubic yards, US tons, and 50 lb bags of sand to level a lawn, by area and leveling depth.',
    description: `Lawn leveling is done in thin passes: about 1/4 to 1/2 inch of sand at a time, worked into the turf so grass still shows through, then repeated in a later season if low spots remain. Covering 1,000 sq ft at 1/4 inch deep takes about 0.77 cubic yards of sand, and a 1/2 inch pass takes about 1.54 cubic yards — roughly 2.08 US tons or 84 bags of 50 lb before waste. This leveling sand calculator converts your lawn area and pass depth into cubic yards, tons, and bags with a 10% allowance for settling and aeration holes. Use washed, screened leveling or masonry sand, level during the active growing season for your grass type, and never bury living turf under more than about an inch in a single pass. Badly uneven lawns are a multi-season project, not one deep pour.`,
    inputs: [
      { id: 'area', label: 'Lawn Area', placeholder: 'e.g. 1000 (sq ft)', unit: 'ft²' },
      { id: 'depth', label: 'Leveling Depth', placeholder: 'e.g. 0.5 (inches) — typical pass is 1/4 to 1/2 in', unit: 'in' },
    ],
  },

  // ── 14. Arena Sand ─────────────────────────────────────
  {
    slug: 'arena-sand-calculator',
    name: 'Arena Sand Calculator',
    icon: 'Layers',
    intro: 'Calculate cubic yards, US tons, and bags of arena sand for a horse arena or riding ring footing.',
    description: `Arena footing is usually installed 2 to 4 inches deep over a compacted base, and the depth you choose drives the order: a standard 100 ft by 200 ft arena at 3 inches deep needs about 185 cubic yards of sand before compaction and waste. This arena sand calculator converts arena length, width, and footing depth into cubic yards, US tons, and 50 lb bags with a 10% allowance, using washed angular arena sand density. Too little depth exposes the base and creates hard spots; too much makes footing deep, tiring, and harder to maintain. For most disciplines, start around 2.5 to 3 inches of washed, screened arena sand, ride on it, and top up in thin layers rather than overfilling at once. Confirm the delivered density with your supplier, since arena sand sold by the ton varies with moisture.`,
    inputs: [
      { id: 'length', label: 'Arena Length', placeholder: 'e.g. 200 (feet)', unit: 'ft' },
      { id: 'width', label: 'Arena Width', placeholder: 'e.g. 100 (feet)', unit: 'ft' },
      { id: 'depth', label: 'Footing Depth', placeholder: 'e.g. 3 (inches) — typical arena footing is 2 to 4 in', unit: 'in' },
    ],
  },

  // ── 15. Sharp Sand ─────────────────────────────────────
  {
    slug: 'sharp-sand-calculator',
    name: 'Sharp Sand Calculator',
    icon: 'Layers',
    intro: 'Calculate cubic yards, US tons, and 50 lb bags of sharp sand for concrete, screed, bedding, and drainage layers.',
    description: `Sharp sand is coarse, angular, washed sand used where grains need to lock together: concrete mixes, floor screed, paver bedding, and drainage layers. Because the angular grains pack tightly, sharp sand is denser than play or mason sand — about 108 lb per cubic foot, or roughly 1.46 US tons per cubic yard. This sharp sand calculator converts your area length, width, and layer depth into cubic yards, US tons, and 50 lb bags with a 10% allowance for compaction and waste. For a 10 ft by 10 ft area at 2 inches deep, expect about 0.68 cubic yards, just under 1 US ton, or 40 bags. Order sharp sand by the ton for screed and concrete work, and confirm whether your supplier sells it washed, since unwashed sharp sand carries clay and fines that weaken mixes.`,
    inputs: [
      { id: 'length', label: 'Area Length', placeholder: 'e.g. 10 (feet)', unit: 'ft' },
      { id: 'width', label: 'Area Width', placeholder: 'e.g. 10 (feet)', unit: 'ft' },
      { id: 'depth', label: 'Layer Depth', placeholder: 'e.g. 2 (inches)', unit: 'in' },
    ],
    guide: {
      heading: 'How much sharp sand do I need?',
      formula: 'Cubic feet = length (ft) × width (ft) × depth (in) ÷ 12 × 1.10 compaction allowance. Pounds = cubic feet × 108 (sharp sand density). Cubic yards = cubic feet ÷ 27.',
      example: 'A 10 × 10 ft area at 2 inches deep: 10 × 10 × 2 ÷ 12 = 16.7 cubic feet, plus 10% compaction = 18.3 cubic feet (0.68 cubic yards). At 108 lb per cubic foot that is about 1,980 lb — just under 1 US ton, or 40 bags of 50 lb.',
      tableTitle: 'Sharp sand for a 10 × 10 ft area by depth',
      tableHead: ['Depth', 'Cubic yards', 'US tons', '50 lb bags'],
      tableRows: [
        ['1 inch', '0.34', '0.50', '20'],
        ['2 inches', '0.68', '0.99', '40'],
        ['3 inches', '1.02', '1.49', '60'],
        ['4 inches', '1.36', '1.98', '80'],
      ],
      tableNote: 'Includes the 10% compaction allowance. Sharp sand compacts more than rounded sand, so do not skip the allowance on bedding and screed layers.',
      faqs: [
        { question: 'What is sharp sand used for?', answer: 'Concrete, floor screed, paver and slab bedding, and drainage layers — anywhere angular grains locking together gives strength and stability. It is not a play or sandbox sand because the grains are coarse and abrasive.' },
        { question: 'How much does a cubic yard of sharp sand weigh?', answer: 'About 2,916 lb, or 1.46 US tons, at a typical density of 108 lb per cubic foot. Wet sharp sand weighs noticeably more, so a ton delivered after rain covers less volume.' },
        { question: 'Sharp sand vs builder sand — what is the difference?', answer: 'Sharp sand is coarse and angular for strength in concrete and screed. Builder (mason) sand is finer and smoother for mortar and rendering, where workability matters more than grain lock.' },
        { question: 'How many 50 lb bags of sharp sand make a cubic yard?', answer: 'About 59 bags. Bagged sharp sand makes sense for small repairs; past roughly 40 bags, bulk delivery by the ton or cubic yard is usually cheaper.' },
      ],
    },
  },

  // ── 16. Stabilized Sand ────────────────────────────────
  {
    slug: 'stabilized-sand-calculator',
    name: 'Stabilized Sand Calculator',
    icon: 'TreePine',
    intro: 'Calculate cubic yards, US tons, and bags of stabilized sand or decomposed granite for paths, patios, and walkways.',
    description: `Stabilized sand — usually decomposed granite or crushed stone fines blended with a binder — forms a firm, permeable surface for garden paths, patios, and walkways without concrete. It is typically installed 2 to 3 inches deep over a compacted base, then wetted and compacted so the binder sets. This stabilized sand calculator converts path length, width, and depth into cubic yards, US tons, and 50 lb bags with a 10% compaction allowance, using about 105 lb per cubic foot. A 20 ft by 4 ft path at 3 inches deep needs roughly 0.81 cubic yards, about 1.16 US tons, or 47 bags. Buy stabilized material pre-blended with binder where possible, keep the surface crowned slightly for drainage, and expect to top up and re-compact thin spots every year or two.`,
    inputs: [
      { id: 'length', label: 'Path Length', placeholder: 'e.g. 20 (feet)', unit: 'ft' },
      { id: 'width', label: 'Path Width', placeholder: 'e.g. 4 (feet)', unit: 'ft' },
      { id: 'depth', label: 'Layer Depth', placeholder: 'e.g. 3 (inches) — typical stabilized layer is 2 to 3 in', unit: 'in' },
    ],
    guide: {
      heading: 'How much stabilized sand for a path?',
      formula: 'Cubic feet = length (ft) × width (ft) × depth (in) ÷ 12 × 1.10 compaction allowance. Pounds = cubic feet × 105. Cubic yards = cubic feet ÷ 27.',
      example: 'A 20 × 4 ft garden path at 3 inches deep: 20 × 4 × 3 ÷ 12 = 20 cubic feet, plus 10% compaction = 22 cubic feet (0.81 cubic yards). At 105 lb per cubic foot that is about 2,310 lb — 1.16 US tons, or 47 bags of 50 lb.',
      tableTitle: 'Stabilized sand for a 4 ft wide path at 3 inches deep',
      tableHead: ['Path length', 'Cubic yards', 'US tons', '50 lb bags'],
      tableRows: [
        ['10 ft', '0.41', '0.58', '24'],
        ['20 ft', '0.81', '1.16', '47'],
        ['30 ft', '1.22', '1.73', '70'],
        ['50 ft', '2.04', '2.89', '116'],
      ],
      tableNote: 'Includes the 10% compaction allowance. Stabilized surfaces compact significantly when wetted and rolled, so ordering exactly the loose volume leaves the path thin.',
      faqs: [
        { question: 'How deep should stabilized sand be?', answer: 'About 2 to 3 inches over a compacted aggregate base for foot traffic. Thinner layers crack and rut; much deeper layers stay soft and waste material.' },
        { question: 'Stabilized sand vs decomposed granite?', answer: 'Decomposed granite is the base material; stabilized decomposed granite has a binder mixed in so the surface sets firm and resists erosion. Plain DG stays looser and tracks more on shoes.' },
        { question: 'How much does a cubic yard of stabilized sand weigh?', answer: 'Roughly 2,835 lb, or 1.42 US tons, at about 105 lb per cubic foot. Coverage at 3 inches deep is around 100 sq ft per cubic yard after compaction.' },
        { question: 'Does stabilized sand need maintenance?', answer: 'Yes, light maintenance: rake and re-compact worn spots, top up thin areas, and keep drainage working so water does not sit on the surface. Expect a top-up every year or two on busy paths.' },
      ],
    },
  },

  // ── 17. Fill Sand ──────────────────────────────────────
  {
    slug: 'fill-sand-calculator',
    name: 'Fill Sand Calculator',
    icon: 'Layers',
    intro: 'Calculate cubic yards and US tons of fill sand for backfilling, grading, trenches, and raising low areas.',
    description: `Fill sand is inexpensive, dense sand used to backfill trenches, bed pipes, grade and raise low areas, and build up under slabs and pavers where finish quality does not matter. At about 110 lb per cubic foot it is one of the heaviest common sands — roughly 1.49 US tons per cubic yard. This fill sand calculator converts length, width, and fill depth into cubic yards, US tons, and 50 lb bag equivalents with a 10% allowance for compaction, because fill settles and must be compacted in layers. Raising a 20 ft by 10 ft area by 6 inches takes about 4.07 cubic yards, roughly 6.05 US tons. Compact fill sand in 4 to 6 inch lifts with water and a plate compactor; dumping the full depth at once leaves voids that settle later under slabs and pavers.`,
    inputs: [
      { id: 'length', label: 'Area Length', placeholder: 'e.g. 20 (feet)', unit: 'ft' },
      { id: 'width', label: 'Area Width', placeholder: 'e.g. 10 (feet)', unit: 'ft' },
      { id: 'depth', label: 'Fill Depth', placeholder: 'e.g. 6 (inches)', unit: 'in' },
    ],
    guide: {
      heading: 'How much fill sand do I need?',
      formula: 'Cubic feet = length (ft) × width (ft) × depth (in) ÷ 12 × 1.10 compaction allowance. Pounds = cubic feet × 110 (fill sand density). Cubic yards = cubic feet ÷ 27.',
      example: 'Raising a 20 × 10 ft area by 6 inches: 20 × 10 × 6 ÷ 12 = 100 cubic feet, plus 10% compaction = 110 cubic feet (4.07 cubic yards). At 110 lb per cubic foot that is about 12,100 lb — 6.05 US tons, so order 6 to 6.5 tons delivered.',
      tableTitle: 'Fill sand for a 20 × 10 ft area by depth',
      tableHead: ['Fill depth', 'Cubic yards', 'US tons', '50 lb bags'],
      tableRows: [
        ['3 inches', '2.04', '3.03', '121'],
        ['6 inches', '4.07', '6.05', '242'],
        ['12 inches', '8.15', '12.10', '484'],
      ],
      tableNote: 'Includes the 10% compaction allowance. At these volumes always buy fill sand in bulk by the ton or cubic yard — bags are only for tiny patches.',
      faqs: [
        { question: 'What is fill sand used for?', answer: 'Backfilling trenches and foundations, bedding pipes, grading and raising low spots, and building up under slabs, pavers, and pools. It is chosen for price and compaction, not appearance.' },
        { question: 'How much does a cubic yard of fill sand weigh?', answer: 'About 2,970 lb, or 1.49 US tons, at roughly 110 lb per cubic foot. A standard dump truck load of 10 cubic yards is therefore around 15 tons — check driveway and bridge limits before delivery.' },
        { question: 'Fill sand vs topsoil for raising a yard?', answer: 'Use fill sand (or fill dirt) for the bulk raise and compaction, then a few inches of topsoil on top where grass or plants will grow. Pure fill sand has almost no nutrients and drains too fast for a lawn surface.' },
        { question: 'How do I compact fill sand properly?', answer: 'Place it in 4 to 6 inch layers, wet each layer lightly, and run a plate compactor over it before adding the next. One deep loose dump settles unevenly and can crack slabs poured over it.' },
      ],
    },
  },
];

const baseCategoryBySlug = {
  'sand-calculator-for-brickwork': 'cement-and-masonry-calculators',
  'sand-calculator-for-mixing-with-cement': 'cement-and-masonry-calculators',
  'sand-calculator-for-concrete': 'cement-and-masonry-calculators',
};

export const calculators = [
  ...baseCalculators.map((calc) => ({
    ...calc,
    category: baseCategoryBySlug[calc.slug] || 'sand-calculators',
  })),
  ...expansionCalculators,
];

export const calculatorsByCategory = (categorySlug) =>
  calculators.filter((calc) => calc.category === categorySlug);
