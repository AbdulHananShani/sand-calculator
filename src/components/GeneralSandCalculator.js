'use client';

import { useMemo, useState } from 'react';
import { Calculator, Copy, Check } from 'lucide-react';

const SAND_TYPES = [
  { id: 'mason', name: 'Mason / leveling sand', density: 100 },
  { id: 'concrete', name: 'Concrete sand', density: 105 },
  { id: 'play', name: 'Play sand', density: 95 },
  { id: 'fill', name: 'Fill sand', density: 110 },
  { id: 'paver', name: 'Paver bedding sand', density: 105 },
];

function number(value, fallback = 0) {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export default function GeneralSandCalculator() {
  const [shape, setShape] = useState('rectangle');
  const [length, setLength] = useState('10');
  const [width, setWidth] = useState('10');
  const [diameter, setDiameter] = useState('10');
  const [area, setArea] = useState('100');
  const [depth, setDepth] = useState('2');
  const [sandType, setSandType] = useState(SAND_TYPES[0]);
  const [waste, setWaste] = useState('10');
  const [pricePerYard, setPricePerYard] = useState('');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const areaSqFt =
      shape === 'circle'
        ? Math.PI * Math.pow(number(diameter) / 2, 2)
        : shape === 'area'
          ? number(area)
          : number(length) * number(width);
    const depthFt = number(depth) / 12;
    const wasteFactor = 1 + Math.min(Math.max(parseFloat(waste) || 0, 0), 50) / 100;
    const cubicFeet = areaSqFt * depthFt * wasteFactor;
    const cubicYards = cubicFeet / 27;
    const pounds = cubicFeet * sandType.density;
    const tons = pounds / 2000;
    const bags50 = Math.ceil(pounds / 50);
    const price = parseFloat(pricePerYard);
    const cost = Number.isFinite(price) && price > 0 ? cubicYards * price : null;
    return { areaSqFt, cubicFeet, cubicYards, pounds, tons, bags50, cost };
  }, [shape, length, width, diameter, area, depth, sandType, waste, pricePerYard]);

  const summary = `Sand estimate: ${result.cubicYards.toFixed(2)} cubic yards, ${result.tons.toFixed(2)} US tons, about ${result.bags50} x 50 lb bags (${sandType.name}, ${depth} in deep, ${waste}% waste allowance).`;

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const field = (label, value, setValue, unit, step = 'any') => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-gray-300">{label}</span>
      <span className="relative block">
        <input
          type="number"
          inputMode="decimal"
          min="0"
          step={step}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="input-field pr-14"
        />
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">{unit}</span>
      </span>
    </label>
  );

  return (
    <div className="card-glass p-5 text-left sm:p-7" id="calculator">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600/20 text-primary-400">
          <Calculator className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-white">How much sand do you need?</h2>
          <p className="text-sm text-gray-500">Results update as you type. US units, with waste allowance.</p>
        </div>
      </div>

      <div className="mb-5 grid grid-cols-3 gap-2" role="tablist" aria-label="Area shape">
        {[
          ['rectangle', 'Rectangle'],
          ['circle', 'Circle'],
          ['area', 'Known area'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setShape(value)}
            aria-pressed={shape === value}
            className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
              shape === value
                ? 'border-primary-500/60 bg-primary-600/20 text-primary-300'
                : 'border-gray-700 bg-dark-900/50 text-gray-400 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {shape === 'rectangle' && (
          <>
            {field('Length', length, setLength, 'ft')}
            {field('Width', width, setWidth, 'ft')}
          </>
        )}
        {shape === 'circle' && field('Diameter', diameter, setDiameter, 'ft')}
        {shape === 'area' && field('Area', area, setArea, 'sq ft')}
        {field('Sand depth', depth, setDepth, 'in')}
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-gray-300">Sand type</span>
          <select
            value={sandType.id}
            onChange={(e) => setSandType(SAND_TYPES.find((s) => s.id === e.target.value))}
            className="input-field"
          >
            {SAND_TYPES.map((sand) => (
              <option key={sand.id} value={sand.id}>
                {sand.name} ({sand.density} lb/ft³)
              </option>
            ))}
          </select>
        </label>
        {field('Waste / compaction allowance', waste, setWaste, '%', '1')}
        {field('Price per cubic yard (optional)', pricePerYard, setPricePerYard, '$/yd³')}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-live="polite">
        {[
          [`${result.cubicYards.toFixed(2)}`, 'cubic yards to order'],
          [`${result.tons.toFixed(2)}`, 'US tons'],
          [`${result.bags50}`, '50 lb bags'],
          [`${result.cubicFeet.toFixed(1)}`, 'cubic feet'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-primary-500/25 bg-primary-600/10 p-4 text-center">
            <div className="text-2xl font-black text-white sm:text-3xl">{value}</div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wide text-gray-400">{label}</div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-gray-400">
        That covers about <strong className="text-gray-200">{result.areaSqFt.toFixed(0)} sq ft</strong> at {depth || 0} inches deep
        and weighs roughly <strong className="text-gray-200">{Math.round(result.pounds).toLocaleString('en-US')} lb</strong>.
        {result.cost !== null && (
          <> Estimated material cost: <strong className="text-gray-200">${result.cost.toFixed(2)}</strong> before delivery and tax.</>
        )}
      </p>

      <button type="button" onClick={copySummary} className="btn-secondary mt-5 inline-flex items-center gap-2 text-sm">
        {copied ? <Check className="h-4 w-4 text-primary-400" /> : <Copy className="h-4 w-4" />}
        {copied ? 'Copied' : 'Copy order summary'}
      </button>
    </div>
  );
}
