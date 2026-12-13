import type { SpecimenMode } from './disorders';

/**
 * Labels that float around the 3D specimen on the disorder pages. Each one
 * names something in the scene and opens into a short note. Every note is
 * taken from facts already on the disorder pages (src/content/disorder-explainers.ts
 * and src/content/disorders.ts), so nothing here is new information.
 *
 * `at` places the label around the lens: t = top, b = bottom, l = left, r = right.
 */
export type SpecimenSlot = 'tl' | 'tr' | 'l' | 'r' | 'bl' | 'br';
export type SpecimenNote = { label: string; body: string; at: SpecimenSlot };

export const specimenNotes: Record<SpecimenMode, { healthy: SpecimenNote[]; affected: SpecimenNote[] }> = {
  scd: {
    healthy: [
      { at: 'tl', label: 'Round shape', body: 'Healthy red blood cells are round and flexible.' },
      { at: 'r', label: 'Flexible', body: 'Being flexible lets them move freely through small blood vessels.' },
    ],
    affected: [
      { at: 'tl', label: 'HbS', body: 'A mutation in the beta-globin gene produces an abnormal hemoglobin called HbS.' },
      { at: 'r', label: 'Sticky and stiff', body: 'Sickled cells are sticky and non-flexible. They block small blood vessels, cutting blood and oxygen to tissues.' },
      { at: 'bl', label: 'Dies early', body: 'Sickled cells die early, causing chronic hemolytic anemia. Both kinds of damage lead to pain, fatigue and organ damage.' },
    ],
  },
  thal: {
    healthy: [
      { at: 'tl', label: 'Hemoglobin', body: 'Hemoglobin is the main protein inside red blood cells.' },
      { at: 'r', label: 'Globin chains', body: 'Hemoglobin is built from alpha and beta globin chains.' },
    ],
    affected: [
      { at: 'tl', label: 'Less hemoglobin', body: 'A change in the gene responsible for hemoglobin means the body cannot make enough of it.' },
      { at: 'r', label: 'Less oxygen', body: 'Lower hemoglobin means less oxygen reaches the tissues.' },
      { at: 'bl', label: 'Alpha or beta', body: 'In alpha thalassemia the body makes very few or no alpha globin chains. In beta thalassemia, very few or no beta chains.' },
    ],
  },
  pkd: {
    healthy: [
      { at: 'tl', label: 'Pyruvate kinase', body: 'This enzyme helps break down glucose into ATP, the energy red cells use.' },
      { at: 'r', label: '~120 days', body: 'A healthy red blood cell lasts about 120 days, or about 4 months.' },
    ],
    affected: [
      { at: 'tl', label: 'Short of energy', body: 'Without enough pyruvate kinase, red cells run short of energy, then break down and die.' },
      { at: 'r', label: 'A few weeks', body: 'With PK deficiency, a red cell lasts roughly a few weeks instead of about four months.' },
      { at: 'bl', label: 'The spleen', body: 'The spleen destroys the broken cells. Red cells break down faster than the body can replace them.' },
    ],
  },
  hemo: {
    healthy: [
      { at: 'tl', label: 'Platelets', body: 'Platelets and clotting proteins work together to help the blood clot.' },
      { at: 'r', label: 'Clotting factors', body: 'Factor VIII and factor IX are clotting proteins. Hemophilia A lacks factor VIII; hemophilia B lacks factor IX.' },
    ],
    affected: [
      { at: 'tl', label: 'Missing pieces', body: 'Clotting proteins, or the platelets that help blood clot, are missing or do not work properly.' },
      { at: 'r', label: 'Slow clotting', body: 'Blood takes longer to clot, so bleeding goes on for longer.' },
      { at: 'bl', label: 'Joints and muscles', body: 'The main risk is bleeding into muscles, joints or vital organs. Joints, especially the knees, are the most common place for bleeds.' },
    ],
  },
  aa: {
    healthy: [
      { at: 'tl', label: 'Bone marrow', body: 'Stem cells in the bone marrow make the body’s blood cells.' },
      { at: 'r', label: 'Three cell types', body: 'Red cells, white cells and platelets normally stay within certain ranges.' },
      { at: 'bl', label: 'White cells', body: 'The larger pale cells are white blood cells. The marrow makes them alongside red cells and platelets.' },
    ],
    affected: [
      { at: 'tl', label: 'Damaged marrow', body: 'Stem cells, or the environment in the bone marrow, are defective or damaged.' },
      { at: 'r', label: 'All counts low', body: 'Red blood cells, white blood cells and platelets are all low.' },
      { at: 'bl', label: 'What people notice', body: 'There may be no symptoms. When there are, they can include fatigue, frequent infections, fever, and easy bruising or bleeding.' },
    ],
  },
  fa: {
    healthy: [
      { at: 'tl', label: 'Bone marrow', body: 'Healthy bone marrow makes red cells, white cells and platelets.' },
      { at: 'r', label: 'Three cell types', body: 'Red cells, white cells and platelets all come from the marrow.' },
      { at: 'bl', label: 'White cells', body: 'The larger pale cells are white blood cells, one of the three kinds of cell the marrow makes.' },
    ],
    affected: [
      { at: 'tl', label: 'Marrow failure', body: 'Most children with FA develop marrow failure symptoms by age 10, and nearly all adults by age 50.' },
      { at: 'r', label: 'Cancer risk', body: 'People with FA have a higher risk of blood disorders and some kinds of cancer.' },
      { at: 'bl', label: 'The whole body', body: 'FA also causes physical differences that can affect organs and appearance.' },
    ],
  },
};
