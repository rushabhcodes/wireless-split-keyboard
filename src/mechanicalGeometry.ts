import data from './generated/mechanical-geometry.json'
export type Half = 'left' | 'right'
export type Point = { x: number; y: number }
export type KeyPosition = typeof data.halves.left.keys[number]
export const mechanicalGeometry = data
export const geometryFor = (half: Half) => data.halves[half]
export const boardDimensions = data.dimensions
