/**
 * tscircuit - lc-tank-resonant-freq
 */
export function calcLcResonance(lHenry: number, cFarad: number): number { return 1 / (2 * Math.PI * Math.sqrt(lHenry * cFarad)); }
