/**
 * tscircuit - wheatstone-bridge-balance
 */
export function calcBridgeVout(vin: number, r1: number, r2: number, r3: number, rx: number): number { return vin * (rx / (r3 + rx) - r2 / (r1 + r2)); }
