/**
 * tscircuit - skin-effect-trace-depth
 */
export function calcSkinDepth(freqHz: number, resistivity = 1.68e-8, muR = 1): number { return Math.sqrt(resistivity / (Math.PI * freqHz * 4e-7 * Math.PI * muR)); }
