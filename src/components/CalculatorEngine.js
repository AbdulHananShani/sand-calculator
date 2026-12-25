// ============================================================
// FILE: src/components/CalculatorEngine.js
// PURPOSE: Advanced calculator engine with sand type selector.
//          Shows recommended sand types with descriptions,
//          uses real density values for accurate calculations,
//          and displays detailed results with sand properties.
// PLACEMENT: src/components/CalculatorEngine.js (REPLACE)
// ============================================================

'use client';

import { useState } from 'react';
import { Calculator, RotateCcw, CheckCircle, ChevronDown, ChevronUp, Info } from 'lucide-react';
import { sandTypesByCalculator, DENSITIES } from '@/data/sandTypes';

// -- All calculator formulas -------------------------------------------
// Now use dynamic density from selected sand type
const formulas = {

  'sand-calculator-for-yards': (inputs, density) => {
    const l = parseFloat(inputs.length);
    const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth) / 12;
    if (isNaN(l) || isNaN(w) || isNaN(d)) return null;
    const cubicFeet  = l * w * d;
    const cubicYards = cubicFeet / 27;
    const pounds     = cubicFeet * density;
    const tons       = pounds / 2000;
    const bags50     = Math.ceil(pounds / 50);
    return [
      { label: 'Volume',              value: cubicFeet.toFixed(2),  unit: 'Cubic Feet' },
      { label: 'Volume',              value: cubicYards.toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight',              value: pounds.toFixed(0),     unit: 'Pounds' },
      { label: 'Weight',              value: tons.toFixed(2),       unit: 'US Tons' },
      { label: 'Bags Needed (50 lb)', value: bags50,                unit: 'Bags' },
    ];
  },

  'sand-calculator-for-pavers': (inputs, density) => {
    const a = parseFloat(inputs.area);
    const d = parseFloat(inputs.depth) / 12;
    if (isNaN(a) || isNaN(d)) return null;
    const cubicFeet  = a * d;
    const cubicYards = cubicFeet / 27;
    const pounds     = cubicFeet * density;
    const tons       = pounds / 2000;
    const bags50     = Math.ceil(pounds / 50);
    return [
      { label: 'Volume',              value: cubicFeet.toFixed(2),  unit: 'Cubic Feet' },
      { label: 'Volume',              value: cubicYards.toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight',              value: pounds.toFixed(0),     unit: 'Pounds' },
      { label: 'Weight',              value: tons.toFixed(2),       unit: 'US Tons' },
      { label: 'Bags Needed (50 lb)', value: bags50,                unit: 'Bags' },
    ];
  },

  'sand-calculator-for-aquarium': (inputs, density) => {
    const l = parseFloat(inputs.length);
    const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth);
    if (isNaN(l) || isNaN(w) || isNaN(d)) return null;
    const cubicInches = l * w * d;
    const cubicFeet   = cubicInches / 1728;
    const pounds      = cubicFeet * density;
    const kg          = pounds * 0.453592;
    const bags10      = Math.ceil(pounds / 10);
    return [
      { label: 'Volume',               value: cubicInches.toFixed(2), unit: 'Cubic Inches' },
      { label: 'Weight',               value: pounds.toFixed(1),      unit: 'Pounds' },
      { label: 'Weight',               value: kg.toFixed(1),          unit: 'Kilograms' },
      { label: 'Bags Needed (10 lb)',  value: bags10,                  unit: 'Bags' },
    ];
  },

  'sand-calculator-for-pool': (inputs, density) => {
    const l = parseFloat(inputs.length);
    const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth) / 12;
    if (isNaN(l) || isNaN(w) || isNaN(d)) return null;
    const cubicFeet  = l * w * d;
    const cubicYards = cubicFeet / 27;
    const pounds     = cubicFeet * density;
    const tons       = pounds / 2000;
    return [
      { label: 'Volume', value: cubicFeet.toFixed(2),  unit: 'Cubic Feet' },
      { label: 'Volume', value: cubicYards.toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: pounds.toFixed(0),     unit: 'Pounds' },
      { label: 'Weight', value: tons.toFixed(2),       unit: 'US Tons' },
    ];
  },

  'sand-calculator-for-sandbox': (inputs, density) => {
    const l = parseFloat(inputs.length);
    const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth) / 12;
    if (isNaN(l) || isNaN(w) || isNaN(d)) return null;
    const cubicFeet = l * w * d;
    const pounds    = cubicFeet * density;
    const bags50    = Math.ceil(pounds / 50);
    const bags25    = Math.ceil(pounds / 25);
    return [
      { label: 'Volume',              value: cubicFeet.toFixed(2), unit: 'Cubic Feet' },
      { label: 'Weight',              value: pounds.toFixed(0),    unit: 'Pounds' },
      { label: 'Bags Needed (50 lb)', value: bags50,               unit: 'Bags' },
      { label: 'Bags Needed (25 lb)', value: bags25,               unit: 'Bags' },
    ];
  },

  'sand-calculator-for-artificial-grass': (inputs) => {
    const a = parseFloat(inputs.area);   // sq ft
    const r = parseFloat(inputs.rate);   // lb per sq ft
    if (isNaN(a) || isNaN(r)) return null;
    const pounds = a * r;
    const tons   = pounds / 2000;
    const bags50 = Math.ceil(pounds / 50);
    return [
      { label: 'Total Sand Required', value: pounds.toFixed(0), unit: 'Pounds' },
      { label: 'Total Sand Required', value: tons.toFixed(3),   unit: 'US Tons' },
      { label: 'Bags Needed (50 lb)', value: bags50,            unit: 'Bags' },
    ];
  },

  'sand-calculator-for-brickwork': (inputs, density) => {
    const bricks = parseFloat(inputs.bricks);
    const joint  = parseFloat(inputs.joint);
    if (isNaN(bricks) || isNaN(joint)) return null;
    const baseTonnes     = (bricks / 1000) * 1.0;
    const adjustedTonnes = baseTonnes * (joint / 10);
    const kg             = adjustedTonnes * 1000;
    // Adjust for density — sharper/denser sand needs slightly less volume
    const densityFactor  = density / 100;
    const adjustedKg     = kg * densityFactor;
    const cementBags     = Math.ceil((adjustedKg * 2.20462 / 4) / 94); // ~1:4 cement:sand by weight, 94 lb bags
    return [
      { label: 'Sharp Sand Required',  value: ((adjustedKg * 2.20462) / 2000).toFixed(3), unit: 'US Tons' },
      { label: 'Sharp Sand Required',  value: Math.round(adjustedKg * 2.20462).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Cement Bags (94 lb)',  value: cementBags,                     unit: 'Bags' },
      { label: 'Mortar Volume (est.)', value: (adjustedTonnes * 0.67 * 35.3147).toFixed(2), unit: 'ft³' },
    ];
  },

  'sand-calculator-for-circles': (inputs, density) => {
    const d     = parseFloat(inputs.diameter);
    const depth = parseFloat(inputs.depth) / 12;
    if (isNaN(d) || isNaN(depth)) return null;
    const radius     = d / 2;
    const areaSqFt   = Math.PI * radius * radius;
    const cubicFeet  = areaSqFt * depth;
    const cubicYards = cubicFeet / 27;
    const pounds     = cubicFeet * density;
    const bags50     = Math.ceil(pounds / 50);
    return [
      { label: 'Circle Area', value: areaSqFt.toFixed(2),   unit: 'ft²' },
      { label: 'Volume',      value: cubicFeet.toFixed(2),  unit: 'Cubic Feet' },
      { label: 'Volume',      value: cubicYards.toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight',      value: pounds.toFixed(0),     unit: 'Pounds' },
      { label: 'Bags (50 lb)',value: bags50,                unit: 'Bags' },
    ];
  },

  'sand-calculator-for-mixing-with-cement': (inputs, density) => {
    const vol   = parseFloat(inputs.volume); // cubic feet of mortar
    const ratio = parseFloat(inputs.ratio);  // sand parts per 1 part cement
    if (isNaN(vol) || isNaN(ratio)) return null;
    const totalParts = ratio + 1;
    const sandVol    = (vol * ratio) / totalParts;
    const cementVol  = vol / totalParts;
    const sandLb     = sandVol * density;
    const cementLb   = cementVol * 94; // 1 ft³ cement ≈ one 94 lb bag
    const bags94     = Math.ceil(cementLb / 94);
    return [
      { label: 'Sand Volume',         value: sandVol.toFixed(2),   unit: 'ft³' },
      { label: 'Sand Weight',         value: Math.round(sandLb).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Cement Volume',       value: cementVol.toFixed(2), unit: 'ft³' },
      { label: 'Cement Bags (94 lb)', value: bags94,               unit: 'Bags' },
    ];
  },

  'sand-calculator-for-concrete': (inputs, density) => {
    const l     = parseFloat(inputs.length);
    const w     = parseFloat(inputs.width);
    const t     = parseFloat(inputs.thickness) / 12;
    const ratio = parseFloat(inputs.ratio);
    if (isNaN(l) || isNaN(w) || isNaN(t) || isNaN(ratio)) return null;
    const totalCubicFeet = l * w * t;
    const totalParts     = 1 + ratio + (ratio * 2);
    const sandFraction   = ratio / totalParts;
    const sandCubicFeet  = totalCubicFeet * sandFraction;
    const sandCubicYards = sandCubicFeet / 27;
    const sandPounds     = sandCubicFeet * density;
    return [
      { label: 'Total Concrete Volume', value: totalCubicFeet.toFixed(2),  unit: 'ft³' },
      { label: 'Sand Required',         value: sandCubicFeet.toFixed(2),   unit: 'ft³' },
      { label: 'Sand Required',         value: sandCubicYards.toFixed(3),  unit: 'Cubic Yards' },
      { label: 'Sand Weight',           value: sandPounds.toFixed(0),      unit: 'Pounds' },
    ];
  },
  'polymeric-sand-calculator': (inputs, density) => {
    const area = parseFloat(inputs.area);
    const L = parseFloat(inputs.paverLength);
    const W = parseFloat(inputs.paverWidth);
    const j = parseFloat(inputs.jointWidth);
    const depth = parseFloat(inputs.jointDepth);
    if ([area, L, W, j, depth].some((v) => isNaN(v) || v <= 0)) return null;
    const jointShare = 1 - (L * W) / ((L + j) * (W + j));
    const cubicFeet = area * jointShare * (depth / 12) * 1.10; // 10% sweeping/settling
    const pounds = cubicFeet * density;
    const bags50 = Math.ceil(pounds / 50);
    return [
      { label: 'Joint Share of Surface', value: (jointShare * 100).toFixed(2), unit: '%' },
      { label: 'Sand Volume', value: cubicFeet.toFixed(2), unit: 'Cubic Feet' },
      { label: 'Sand Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Needed (50 lb)', value: bags50, unit: 'Bags' },
      { label: 'Coverage per Bag', value: Math.round(area / bags50), unit: 'sq ft' },
    ];
  },

  'sand-weight-calculator': (inputs, density) => {
    const yards = parseFloat(inputs.cubicYards);
    if (isNaN(yards) || yards <= 0) return null;
    const cubicFeet = yards * 27;
    const pounds = cubicFeet * density;
    return [
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Volume', value: cubicFeet.toFixed(1), unit: 'Cubic Feet' },
      { label: 'Bags Equivalent (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
      { label: 'Tons per Cubic Yard', value: ((27 * density) / 2000).toFixed(2), unit: 'tons/yd³' },
    ];
  },

  'leveling-sand-calculator': (inputs, density) => {
    const area = parseFloat(inputs.area);
    const depth = parseFloat(inputs.depth);
    if (isNaN(area) || isNaN(depth) || area <= 0 || depth <= 0) return null;
    const cubicFeet = area * (depth / 12) * 1.10; // 10% settling allowance
    const cubicYards = cubicFeet / 27;
    const pounds = cubicFeet * density;
    return [
      { label: 'Sand to Order', value: cubicYards.toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Needed (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
    ];
  },
  'arena-sand-calculator': (inputs, density) => {
    const length = parseFloat(inputs.length);
    const width = parseFloat(inputs.width);
    const depth = parseFloat(inputs.depth);
    if ([length, width, depth].some((v) => isNaN(v) || v <= 0)) return null;
    const cubicFeet = length * width * (depth / 12) * 1.10; // 10% compaction/waste
    const cubicYards = cubicFeet / 27;
    const pounds = cubicFeet * density;
    return [
      { label: 'Sand to Order', value: cubicYards.toFixed(1), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(1), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Equivalent (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
    ];
  },
  'sharp-sand-calculator': (inputs, density) => {
    const length = parseFloat(inputs.length);
    const width = parseFloat(inputs.width);
    const depth = parseFloat(inputs.depth);
    if ([length, width, depth].some((v) => isNaN(v) || v <= 0)) return null;
    const cubicFeet = length * width * (depth / 12) * 1.10; // 10% compaction/waste
    const pounds = cubicFeet * density;
    return [
      { label: 'Sand to Order', value: (cubicFeet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Needed (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
    ];
  },
  'stabilized-sand-calculator': (inputs, density) => {
    const length = parseFloat(inputs.length);
    const width = parseFloat(inputs.width);
    const depth = parseFloat(inputs.depth);
    if ([length, width, depth].some((v) => isNaN(v) || v <= 0)) return null;
    const cubicFeet = length * width * (depth / 12) * 1.10; // 10% compaction allowance
    const pounds = cubicFeet * density;
    return [
      { label: 'Sand to Order', value: (cubicFeet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Needed (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
    ];
  },
  'fill-sand-calculator': (inputs, density) => {
    const length = parseFloat(inputs.length);
    const width = parseFloat(inputs.width);
    const depth = parseFloat(inputs.depth);
    if ([length, width, depth].some((v) => isNaN(v) || v <= 0)) return null;
    const cubicFeet = length * width * (depth / 12) * 1.10; // 10% compaction allowance
    const pounds = cubicFeet * density;
    return [
      { label: 'Sand to Order', value: (cubicFeet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Equivalent (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
    ];
  },
  // ── Expansion calculators (2026-12-25) ───────────────────
  'pool-filter-sand-calculator': (inputs, density) => {
    const diameter = parseFloat(inputs.diameter);
    if (isNaN(diameter) || diameter < 10 || diameter > 48) return null;
    const chart = [[12, 50], [14, 50], [16, 100], [18, 150], [19, 175], [21, 200], [22, 250], [24, 300], [27, 350], [30, 500], [36, 700]];
    let base = chart[chart.length - 1][1];
    if (diameter <= chart[0][0]) base = chart[0][1];
    else {
      for (let i = 1; i < chart.length; i += 1) {
        if (diameter <= chart[i][0]) {
          const [d1, w1] = chart[i - 1];
          const [d2, w2] = chart[i];
          base = w1 + ((w2 - w1) * (diameter - d1)) / (d2 - d1);
          break;
        }
      }
    }
    const factor = density / 100; // 1 silica, 0.8 glass, 0.5 zeolite
    const pounds = Math.round((base * factor) / 25) * 25;
    const bagSize = factor === 0.5 ? 25 : factor === 0.8 ? 40 : 50;
    const filterArea = Math.PI * Math.pow(diameter / 24, 2);
    return [
      { label: 'Media Charge (est.)', value: pounds.toLocaleString('en-US'), unit: 'Pounds' },
      { label: `Bags Needed (${bagSize} lb)`, value: Math.ceil(pounds / bagSize), unit: 'Bags' },
      { label: 'Filter Area', value: filterArea.toFixed(2), unit: 'sq ft' },
      { label: 'Tank Diameter', value: diameter, unit: 'inches' },
    ];
  },
  'aggregate-calculator': (inputs, density) => {
    const l = parseFloat(inputs.length); const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth); const waste = parseFloat(inputs.waste);
    const price = parseFloat(inputs.pricePerTon);
    if ([l, w, d].some((v) => isNaN(v) || v <= 0) || isNaN(waste) || waste < 0) return null;
    const netFeet = l * w * (d / 12);
    const orderFeet = netFeet * (1 + waste / 100);
    const yards = orderFeet / 27;
    const pounds = orderFeet * density;
    const tons = pounds / 2000;
    const results = [
      { label: 'Aggregate to Order', value: yards.toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: tons.toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Truckloads (10 yd³)', value: Math.ceil(yards / 10), unit: 'Loads' },
      { label: 'Net Volume (no allowance)', value: (netFeet / 27).toFixed(2), unit: 'Cubic Yards' },
    ];
    if (!isNaN(price) && price > 0) {
      results.push({ label: 'Material Cost (est.)', value: `$${Math.round(tons * price).toLocaleString('en-US')}`, unit: `at $${price}/ton` });
    }
    return results;
  },
  'gravel-calculator': (inputs, density) => {
    const l = parseFloat(inputs.length); const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth); const waste = parseFloat(inputs.waste);
    if ([l, w, d].some((v) => isNaN(v) || v <= 0) || isNaN(waste) || waste < 0) return null;
    const feet = l * w * (d / 12) * (1 + waste / 100);
    const pounds = feet * density;
    return [
      { label: 'Gravel to Order', value: (feet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Equivalent (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
    ];
  },
  'crushed-stone-calculator': (inputs, density) => {
    const l = parseFloat(inputs.length); const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth); const waste = parseFloat(inputs.waste);
    if ([l, w, d].some((v) => isNaN(v) || v <= 0) || isNaN(waste) || waste < 0) return null;
    const feet = l * w * (d / 12) * (1 + waste / 100);
    const pounds = feet * density;
    return [
      { label: 'Stone to Order', value: (feet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Tons per Cubic Yard', value: ((27 * density) / 2000).toFixed(2), unit: 'tons/yd³' },
    ];
  },
  'drainage-rock-calculator': (inputs, density) => {
    const length = parseFloat(inputs.length); const width = parseFloat(inputs.width);
    const depth = parseFloat(inputs.depth); const pipe = parseFloat(inputs.pipeDiameter);
    const waste = parseFloat(inputs.waste);
    if ([length, width, depth].some((v) => isNaN(v) || v <= 0) || isNaN(pipe) || pipe < 0 || pipe >= width || isNaN(waste) || waste < 0) return null;
    const trenchFeet = length * (width / 12) * (depth / 12);
    const pipeFeet = Math.PI * Math.pow(pipe / 24, 2) * length;
    const stoneFeet = (trenchFeet - pipeFeet) * (1 + waste / 100);
    if (stoneFeet <= 0) return null;
    const pounds = stoneFeet * density;
    const fabric = length * ((width + 2 * depth) / 12);
    return [
      { label: 'Drainage Rock to Order', value: (stoneFeet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Filter Fabric (line + wrap)', value: Math.ceil(fabric).toLocaleString('en-US'), unit: 'sq ft' },
      { label: 'Bags Equivalent (50 lb)', value: Math.ceil(pounds / 50), unit: 'Bags' },
    ];
  },
  'paver-base-calculator': (inputs, density) => {
    const area = parseFloat(inputs.area); const depth = parseFloat(inputs.depth);
    const waste = parseFloat(inputs.waste);
    if ([area, depth].some((v) => isNaN(v) || v <= 0) || isNaN(waste) || waste < 0) return null;
    const feet = area * (depth / 12) * (1 + waste / 100);
    const pounds = feet * density;
    return [
      { label: 'Base Material to Order', value: (feet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Coverage of Order', value: Math.round(area).toLocaleString('en-US'), unit: 'sq ft' },
    ];
  },
  'dirt-calculator': (inputs, density) => {
    const l = parseFloat(inputs.length); const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth); const compaction = parseFloat(inputs.compaction);
    if ([l, w, d].some((v) => isNaN(v) || v <= 0) || isNaN(compaction) || compaction < 0) return null;
    const finishedFeet = l * w * (d / 12);
    const looseFeet = finishedFeet * (1 + compaction / 100);
    const pounds = looseFeet * density;
    return [
      { label: 'Dirt to Order (loose)', value: (looseFeet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Finished Volume', value: (finishedFeet / 27).toFixed(2), unit: 'Cubic Yards' },
    ];
  },
  'topsoil-calculator': (inputs, density) => {
    const l = parseFloat(inputs.length); const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth); const settling = parseFloat(inputs.settling);
    if ([l, w, d].some((v) => isNaN(v) || v <= 0) || isNaN(settling) || settling < 0) return null;
    const feet = l * w * (d / 12) * (1 + settling / 100);
    const pounds = feet * density;
    return [
      { label: 'Topsoil to Order', value: (feet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Weight', value: (pounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Weight', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Bags Equivalent (0.75 ft³)', value: Math.ceil(feet / 0.75).toLocaleString('en-US'), unit: 'Bags' },
    ];
  },
  'mulch-calculator': (inputs, density) => {
    const l = parseFloat(inputs.length); const w = parseFloat(inputs.width);
    const d = parseFloat(inputs.depth); const waste = parseFloat(inputs.waste);
    if ([l, w, d].some((v) => isNaN(v) || v <= 0) || isNaN(waste) || waste < 0) return null;
    const feet = l * w * (d / 12) * (1 + waste / 100);
    const pounds = feet * density;
    return [
      { label: 'Mulch to Order', value: (feet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Bags Needed (2 ft³)', value: Math.ceil(feet / 2), unit: 'Bags' },
      { label: 'Weight (dry, est.)', value: Math.round(pounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Coverage', value: Math.round(l * w).toLocaleString('en-US'), unit: 'sq ft' },
    ];
  },
  'mortar-sand-calculator': (inputs, density) => {
    const bricks = parseFloat(inputs.bricks); const joint = parseFloat(inputs.joint);
    const ratio = parseFloat(inputs.ratio); const waste = parseFloat(inputs.waste);
    if ([bricks, joint, ratio].some((v) => isNaN(v) || v <= 0) || isNaN(waste) || waste < 0) return null;
    // Standard modular brick 7.625 x 3.625 x 2.25 in, single wythe.
    const unitIn3 = (7.625 + joint) * 3.625 * (2.25 + joint);
    const brickIn3 = 7.625 * 3.625 * 2.25;
    const mortarFeet = ((unitIn3 - brickIn3) / 1728) * bricks * (1 + waste / 100);
    const dryFeet = mortarFeet * 1.25;
    const sandFeet = (dryFeet * ratio) / (ratio + 1);
    const cementFeet = dryFeet / (ratio + 1);
    const sandPounds = sandFeet * density;
    return [
      { label: 'Mortar Volume', value: mortarFeet.toFixed(2), unit: 'Cubic Feet' },
      { label: 'Mortar Sand', value: sandFeet.toFixed(2), unit: 'Cubic Feet' },
      { label: 'Sand Weight', value: Math.round(sandPounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Sand Weight', value: (sandPounds / 2000).toFixed(2), unit: 'US Tons' },
      { label: 'Cement Bags (94 lb)', value: Math.ceil(cementFeet), unit: 'Bags' },
    ];
  },
  'cement-calculator': (inputs) => {
    const volume = parseFloat(inputs.volume); const sandRatio = parseFloat(inputs.sandRatio);
    const gravelRatio = parseFloat(inputs.gravelRatio); const waste = parseFloat(inputs.waste);
    if ([volume, sandRatio].some((v) => isNaN(v) || v <= 0) || isNaN(gravelRatio) || gravelRatio < 0 || isNaN(waste) || waste < 0) return null;
    const dryFactor = gravelRatio > 0 ? 1.54 : 1.25;
    const dryFeet = volume * dryFactor * (1 + waste / 100);
    const totalParts = 1 + sandRatio + gravelRatio;
    const cementFeet = dryFeet / totalParts;
    const sandFeet = (dryFeet * sandRatio) / totalParts;
    const gravelFeet = (dryFeet * gravelRatio) / totalParts;
    const cementPounds = cementFeet * 94;
    const waterGallons = (cementPounds * 0.5) / 8.34;
    return [
      { label: 'Cement Bags (94 lb)', value: Math.ceil(cementFeet), unit: 'Bags' },
      { label: 'Cement Weight', value: Math.round(cementPounds).toLocaleString('en-US'), unit: 'Pounds' },
      { label: 'Sand Required', value: sandFeet.toFixed(2), unit: 'Cubic Feet' },
      { label: 'Sand Required', value: (sandFeet / 27).toFixed(2), unit: 'Cubic Yards' },
      { label: 'Gravel Required', value: gravelFeet.toFixed(2), unit: 'Cubic Feet' },
      { label: 'Mixing Water (est.)', value: waterGallons.toFixed(1), unit: 'Gallons' },
    ];
  },
  'lawn-seed-calculator': (inputs) => {
    const area = parseFloat(inputs.area); const preset = parseFloat(inputs.grassType);
    const job = parseFloat(inputs.jobType); const custom = parseFloat(inputs.customRate);
    const allowance = parseFloat(inputs.allowance); const bagSize = parseFloat(inputs.bagSize);
    if ([area, preset, job, bagSize].some((v) => isNaN(v) || v <= 0) || isNaN(allowance) || allowance < 0) return null;
    const rate = !isNaN(custom) && custom > 0 ? custom : preset;
    const seed = (area / 1000) * rate * job * (1 + allowance / 100);
    return [
      { label: 'Seed to Buy', value: seed.toFixed(1), unit: 'Pounds' },
      { label: `Bags Needed (${bagSize} lb)`, value: Math.ceil(seed / bagSize), unit: 'Bags' },
      { label: 'Rate Applied', value: (rate * job).toFixed(2), unit: 'lb / 1,000 sq ft' },
      { label: 'Coverage', value: Math.round(area).toLocaleString('en-US'), unit: 'sq ft' },
    ];
  },
  'sod-calculator': (inputs) => {
    const area = parseFloat(inputs.area); const waste = parseFloat(inputs.waste);
    const pallet = parseFloat(inputs.palletCoverage); const piece = parseFloat(inputs.pieceCoverage);
    const price = parseFloat(inputs.pricePerPallet);
    if ([area, pallet, piece].some((v) => isNaN(v) || v <= 0) || isNaN(waste) || waste < 0) return null;
    const orderArea = area * (1 + waste / 100);
    const pallets = Math.ceil(orderArea / pallet);
    const results = [
      { label: 'Sod to Order', value: Math.ceil(orderArea).toLocaleString('en-US'), unit: 'sq ft' },
      { label: 'Pallets Needed', value: pallets, unit: 'Pallets' },
      { label: 'Pieces / Rolls', value: Math.ceil(orderArea / piece).toLocaleString('en-US'), unit: 'Pieces' },
      { label: 'Leftover Coverage', value: Math.max(0, Math.round(pallets * pallet - orderArea)).toLocaleString('en-US'), unit: 'sq ft' },
    ];
    if (!isNaN(price) && price > 0) {
      results.push({ label: 'Pallet Cost (est.)', value: `$${Math.round(pallets * price).toLocaleString('en-US')}`, unit: `at $${price}/pallet` });
    }
    return results;
  },
  'fertilizer-calculator': (inputs) => {
    const area = parseFloat(inputs.area); const targetN = parseFloat(inputs.targetN);
    const n = parseFloat(inputs.nPercent); const p = parseFloat(inputs.pPercent);
    const k = parseFloat(inputs.kPercent); const bagWeight = parseFloat(inputs.bagWeight);
    if ([area, targetN, n, bagWeight].some((v) => isNaN(v) || v <= 0) || [p, k].some((v) => isNaN(v) || v < 0) || n > 100 || p > 100 || k > 100) return null;
    const perThousand = targetN / (n / 100);
    const product = perThousand * (area / 1000);
    return [
      { label: 'Fertilizer to Apply', value: product.toFixed(1), unit: 'Pounds' },
      { label: `Bags Needed (${bagWeight} lb)`, value: Math.ceil(product / bagWeight), unit: 'Bags' },
      { label: 'Spreader Rate', value: perThousand.toFixed(2), unit: 'lb / 1,000 sq ft' },
      { label: 'Nitrogen Delivered', value: ((product * n) / 100).toFixed(1), unit: 'Pounds N' },
      { label: 'Phosphate Delivered', value: ((product * p) / 100).toFixed(1), unit: 'Pounds P₂O₅' },
      { label: 'Potash Delivered', value: ((product * k) / 100).toFixed(1), unit: 'Pounds K₂O' },
    ];
  },

};

// -- CalculatorEngine Component -------------------------------------------
export default function CalculatorEngine({ calculator }) {

  const sandTypes = sandTypesByCalculator[calculator.slug] || [];
  const defaultSandType = sandTypes.find(s => s.recommended) || sandTypes[0];

  // -- State ----------------------------------------------------------
  const [inputs, setInputs]             = useState(() => Object.fromEntries(
    calculator.inputs.filter((inp) => inp.type === 'select').map((inp) => [inp.id, inp.options[0].value])
  ));
  const [results, setResults]           = useState(null);
  const [error, setError]               = useState('');
  const [selectedSand, setSelectedSand] = useState(defaultSandType || null);
  const [expandedSand, setExpandedSand] = useState(null);

  // -- Handle input change -------------------------------------------
  const handleChange = (id, value) => {
    setInputs(prev => ({ ...prev, [id]: value }));
    setResults(null);
    setError('');
  };

  // -- Handle calculate -----------------------------------------------
  const handleCalculate = () => {
    const missing = calculator.inputs.filter(
      inp => !inp.optional && (!inputs[inp.id] || String(inputs[inp.id]).trim() === '')
    );
    if (missing.length > 0) {
      setError(`Please fill in: ${missing.map(m => m.label).join(', ')}`);
      return;
    }

    const formula  = formulas[calculator.slug];
    const density  = selectedSand ? selectedSand.density : DENSITIES.dry_sand;

    if (!formula) { setError('Formula not found.'); return; }

    const output = formula(inputs, density);
    if (!output) { setError('Invalid values. Please enter valid numbers.'); return; }

    setResults(output);
    setError('');
  };

  // -- Handle reset ---------------------------------------------------
  const handleReset = () => {
    setInputs(Object.fromEntries(
      calculator.inputs.filter((inp) => inp.type === 'select').map((inp) => [inp.id, inp.options[0].value])
    ));
    setResults(null);
    setError('');
  };

  return (
    <div className="flex flex-col gap-6">

      {/* -- STEP 1: Sand Type Selector --------------------------------- */}
      {sandTypes.length > 0 && (
        <div className="card-glass p-6">

          {/* Header */}
          <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-700/50">
            <div className="w-8 h-8 rounded-lg bg-accent-500/20 border border-accent-500/30 flex items-center justify-center">
              <span className="text-accent-400 text-sm font-bold">1</span>
            </div>
            <div>
              <h3 className="text-white font-bold">Select {calculator.materialLabel || 'Sand Type'}</h3>
              <p className="text-gray-500 text-xs">Choose the right material for accurate results</p>
            </div>
          </div>

          {/* Sand type cards */}
          <div className="flex flex-col gap-3">
            {sandTypes.map((sand) => {
              const isSelected = selectedSand?.id === sand.id;
              const isExpanded = expandedSand === sand.id;

              return (
                <div
                  key={sand.id}
                  className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                    isSelected
                      ? 'border-primary-500/60 bg-primary-600/10'
                      : 'border-gray-700/50 bg-dark-900/40 hover:border-gray-600'
                  }`}
                >
                  {/* Sand card header - two separate clickable areas */}
                  <div className="flex items-start gap-3 p-4">

                    {/* Left side - click to SELECT sand type */}
                    <div
                      onClick={() => {
                        setSelectedSand(sand);
                        setResults(null);
                      }}
                      className="flex items-start gap-3 flex-grow cursor-pointer"
                    >
                      {/* Radio indicator */}
                      <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                        isSelected
                          ? 'border-primary-400 bg-primary-400'
                          : 'border-gray-600'
                      }`}>
                        {isSelected && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>

                      {/* Sand info */}
                      <div className="flex-grow min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                            {sand.name}
                          </span>
                          {sand.badge && (
                            <span className="text-xs bg-accent-500/20 text-accent-300 border border-accent-500/30 px-2 py-0.5 rounded-full font-medium">
                              {sand.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-500 text-xs">{sand.tagline}</p>
                        <p className="text-primary-400 text-xs mt-1">
                          {sand.densityLabel || `Density: ${sand.density} lb/ft³`}
                        </p>
                      </div>
                    </div>

                    {/* Right side - click to EXPAND info (separate from select) */}
                    <button
                      type="button"
                      onClick={() => setExpandedSand(isExpanded ? null : sand.id)}
                      className="text-gray-500 hover:text-gray-300 flex-shrink-0 p-1 mt-0.5"
                      title="More info"
                    >
                      <Info className="w-4 h-4" />
                    </button>

                  </div>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-700/30 pt-3 ml-8">

                      {/* Description */}
                      <p className="text-gray-400 text-xs leading-relaxed mb-3">
                        {sand.description}
                      </p>

                      {/* Properties */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {sand.properties.map((prop) => (
                          <span
                            key={prop}
                            className="text-xs bg-dark-800 text-gray-400 border border-gray-700 px-2 py-0.5 rounded-full"
                          >
                            {prop}
                          </span>
                        ))}
                      </div>

                      {/* Best for */}
                      <div className="mb-2">
                        <p className="text-gray-500 text-xs font-medium mb-1">Best for:</p>
                        <div className="flex flex-wrap gap-1">
                          {sand.bestFor.map((use) => (
                            <span
                              key={use}
                              className="text-xs bg-primary-600/10 text-primary-400 border border-primary-500/20 px-2 py-0.5 rounded-full"
                            >
                              {use}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Warning if any */}
                      {sand.warning && (
                        <div className="flex items-start gap-2 mt-2 bg-amber-500/10 border border-amber-500/20 rounded-lg p-2">
                          <span className="text-amber-400 text-xs">⚠️</span>
                          <p className="text-amber-300 text-xs">{sand.warning}</p>
                        </div>
                      )}

                    </div>
                  )}

                </div>
              );
            })}
          </div>

          {/* Selected sand summary */}
          {selectedSand && (
            <div className="mt-4 flex items-center gap-2 bg-primary-600/10 border border-primary-500/20 rounded-xl p-3">
              <CheckCircle className="w-4 h-4 text-primary-400 flex-shrink-0" />
              <p className="text-primary-300 text-xs">
                Using <strong>{selectedSand.name}</strong>{selectedSand.densityLabel ? ` — ${selectedSand.densityLabel}` : ` — density ${selectedSand.density} lb/ft³`}
              </p>
            </div>
          )}

        </div>
      )}

      {/* -- STEP 2: Input Fields ------------------------------------------ */}
      <div className="card-glass p-6 md:p-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-700/50">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            sandTypes.length > 0
              ? 'bg-dark-800 border border-gray-700'
              : 'bg-primary-600/20 border border-primary-500/30'
          }`}>
            {sandTypes.length > 0 ? (
              <span className="text-gray-400 font-bold text-sm">2</span>
            ) : (
              <Calculator className="w-5 h-5 text-primary-400" />
            )}
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">Enter Measurements</h2>
            <p className="text-gray-500 text-sm">Fill in all fields to calculate</p>
          </div>
        </div>

        {/* Input fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {calculator.inputs.map((input) => (
            <div key={input.id} className="flex flex-col gap-2">
              <label
                htmlFor={`field-${input.id}`}
                className="flex items-center justify-between cursor-pointer"
              >
                <span className="text-gray-300 text-sm font-medium">
                  {input.label}
                </span>
                <span className="text-xs bg-primary-600/10 text-primary-400 border border-primary-500/20 px-2 py-0.5 rounded-full">
                  {input.unit}
                </span>
              </label>
              {input.type === 'select' ? (
                <select
                  id={`field-${input.id}`}
                  name={`field-${input.id}`}
                  value={inputs[input.id] || input.options[0].value}
                  onChange={(e) => handleChange(input.id, e.target.value)}
                  className="input-field"
                >
                  {input.options.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="number"
                  id={`field-${input.id}`}
                  name={`field-${input.id}`}
                  min="0"
                  step="any"
                  value={inputs[input.id] || ''}
                  onChange={(e) => handleChange(input.id, e.target.value)}
                  placeholder={input.placeholder}
                  className="input-field"
                  autoComplete="off"
                />
              )}
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button onClick={handleCalculate} className="btn-primary flex items-center justify-center gap-2 flex-1">
            <Calculator className="w-4 h-4" />
            Calculate
          </button>
          <button onClick={handleReset} className="btn-secondary flex items-center justify-center gap-2">
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>

      </div>

      {/* -- STEP 3: Results ------------------------------------------------ */}
      {results && (
        <div className="card-glass p-6 md:p-8 border-primary-500/30">

          {/* Header */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-700/50">
            <div className="w-10 h-10 rounded-xl bg-green-600/20 border border-green-500/30 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">Results</h2>
              <p className="text-gray-500 text-sm">
                {selectedSand ? `Based on ${selectedSand.name}${selectedSand.densityLabel ? ` — ${selectedSand.densityLabel}` : ` at ${selectedSand.density} lb/ft³`}` : 'Based on your measurements and label rates'}
              </p>
            </div>
          </div>

          {/* Results grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.map((result, i) => (
              <div
                key={i}
                className="bg-dark-900/60 border border-gray-700/30 rounded-xl p-4 flex flex-col gap-1"
              >
                <span className="text-gray-500 text-xs uppercase tracking-wider">
                  {result.label}
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black text-gradient">
                    {result.value}
                  </span>
                  <span className="text-gray-400 text-sm font-medium">
                    {result.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Sand type summary in results */}
          {selectedSand && (
            <div className="mt-6 p-4 bg-dark-900/40 border border-gray-700/30 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-500/20 border border-accent-500/30 flex items-center justify-center flex-shrink-0">
                  <Info className="w-4 h-4 text-accent-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold mb-1">
                    {selectedSand.name} {selectedSand.badge || ''}
                  </p>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {selectedSand.description}
                  </p>
                  {selectedSand.warning && (
                    <p className="text-amber-300 text-xs mt-2">
                      ⚠️ {selectedSand.warning}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Disclaimer */}
          <p className="text-gray-600 text-xs mt-4 text-center">
            Results are estimates. Confirm density, coverage, and label rates with your supplier or product label before ordering.
          </p>

        </div>
      )}

    </div>
  );
}