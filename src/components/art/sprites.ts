// Mapas de píxeles para los personajes de las ilustraciones: 'X' es un píxel pintado.

export const PLAYER = [
  '..XXXX..',
  '.XXXXXX.',
  '.X.XX.X.',
  '.XXXXXX.',
  '..XXXX..',
  '.XXXXXX.',
  'X.XXXX.X',
  '..X..X..',
  '.XX..XX.',
] as const

export const ENEMY = ['..XX..', '.XXXX.', 'X.XX.X', 'XXXXXX'] as const

/** Tanque del convoy de war-graph, mirando a la derecha. */
export const TANK = [
  '...XXX....',
  '..XXXXXXXX',
  'XXXXXXXX..',
  'XXXXXXXX..',
  '.X.X.X.X..',
] as const

/** Torre de defensa de war-graph. */
export const TOWER = ['X.X.X', 'XXXXX', '.XXX.', '.X.X.', '.XXX.'] as const
