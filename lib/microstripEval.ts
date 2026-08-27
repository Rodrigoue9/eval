/**
 * tscircuit - microstrip-impedance-calc
 */
export function calcMicrostripZ0(w: number, h: number, er: number): number { return (87 / Math.sqrt(er + 1.41)) * Math.log(5.98 * h / (0.8 * w)); }
