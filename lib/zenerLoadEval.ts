/**
 * tscircuit - zener-load-line-regulator
 */
export function calcZenerCurrent(vin: number, vz: number, rSeries: number, iLoad: number): number { return Math.max(0, (vin - vz) / rSeries - iLoad); }
