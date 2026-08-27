/**
 * tscircuit - timer555-astable-frequency
 */
export function calc555Astable(ra: number, rb: number, c: number) { return { freq: 1.44 / ((ra + 2 * rb) * c), duty: (ra + rb) / (ra + 2 * rb) }; }
