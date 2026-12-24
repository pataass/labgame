import { baseId, dimsOf, NS, JACK, ARM_SLOPE_DEG } from './glassDims.js';

const BORO = 'Borosilicate glass 3.3 (ISO 3585)';
const SCALE = '±5% on the printed scale';

const joint = (label) => {
  const [size, type] = label.split(' · ');
  const n = NS[size];
  return `${size} ${type}: ${n.wide.toFixed(1)} mm wide end, ${n.length} mm ground`;
};

const EXTRA = {
  stillHead: (d) => [
    ['Dimensions', `${d.height} mm high, side arm ${ARM_SLOPE_DEG}° below horizontal (${90 + ARM_SLOPE_DEG}° bend)`],
  ],
  liebigCondenser: (d) => [
    ['Dimensions', `Jacket ${d.jacket} × Ø ${d.jacketOd} mm (${d.jacket / d.jacketOd}:1), inner tube Ø ${d.tube} mm`],
    ['Hose connectors', '2, on the same side'],
  ],
  receivingAdapter: (d) => [['Dimensions', `${d.height} mm high, ${d.reach} mm reach, ${90 + ARM_SLOPE_DEG}° bend`]],
  vigreuxColumn: (d) => [['Dimensions', `Column ${d.length} mm, tube Ø ${d.tube} mm`]],
  burette50: () => [
    ['Graduation', '50 mL in 0.1 mL steps'],
    ['Tolerance', 'Class B, ±0.1 mL'],
    ['Bench model', 'Simplified, not to scale'],
  ],
  labJack: () => [['Platform height', `${JACK.min}–${JACK.max} mm`], ['Material', 'Steel']],
  heatingMantle: () => [['Fits', 'Round-bottom flasks, 250 and 500 mL'], ['Heater', '0–450 °C, power dial 0–100%']],
  clamp: () => [['Reach', 'Up to 190 mm from the rod'], ['Holds', 'Flask necks, condensers and columns'], ['Material', 'Zinc-plated steel, rubber jaws']],
  retortStand: () => [['Dimensions', '60 cm rod, 2 clamps'], ['Material', 'Cast-iron base, stainless steel rod'], ['Bench model', 'Simplified, not to scale']],
  bottlePack: () => [['Material', 'Amber glass, PP caps'], ['Capacity', '3 × 250 mL']],
};

/** Rows of the data sheet for glassware, hardware and bottles. */
export function glassDetails(item) {
  const d = dimsOf(item.id);
  const rows = [];
  if (d?.od) {
    const body = d.shape === 'cylinder' ? 'open top with spout' : `neck Ø ${d.neck} mm`;
    rows.push(['Dimensions', `Ø ${d.od} × ${d.height} mm, ${body}, wall ${d.wall} mm`]);
  }
  rows.push(...(EXTRA[baseId(item.id)]?.(d) || []));
  if (item.capacity && item.kind === 'vessel') rows.push(['Capacity', `${item.capacity} mL nominal`]);
  if (item.joints?.length) rows.push(['Joints', item.joints.map(joint)]);
  if (item.category === 'glassware' || item.kind === 'stopper') rows.push(['Material', BORO]);
  if (d?.marks) rows.push(['Graduation', `${d.marks.join(', ')} mL`], ['Tolerance', SCALE]);
  else if (d?.shape === 'sphere') rows.push(['Tolerance', 'No graduation, the capacity is nominal']);
  if (item.joints?.length) rows.push(['Joint tolerance', 'Taper 1:10, ISO 383']);
  return rows;
}
