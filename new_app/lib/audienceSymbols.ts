export type AudienceId = 'lifters' | 'owners' | 'trainers'

/**
 * One symbol per audience: a dumbbell, a gym's roller shutter, a coach's
 * whistle. The menu, the drawer and the homepage strip all draw from here, so
 * the mark a visitor picks is the mark they land on. `slats` is the one part
 * that moves separately. Drawn on a 40 x 40 grid.
 */
export const AUDIENCE_SYMBOLS: Record<AudienceId, { turn: string, frame: string, slats?: string }> = {
  lifters: {
    turn: 'rotate(-32 20 20)',
    frame: 'M2 20h36M5 14v12m30-12v12M9 9h3a1 1 0 0 1 1 1v20a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1ZM28 9h3a1 1 0 0 1 1 1v20a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1Z',
  },
  owners: {
    turn: '',
    frame: 'M4 35h32M7 35V10l26-5v30M12 35V19h16v16M7 15l26-5',
    slats: 'M12 24h16M12 29h16',
  },
  trainers: {
    turn: 'rotate(-20 20 20)',
    frame: 'M14 11h23v7l-10 2a11 11 0 1 1-13-9ZM21 11v4h5v-4M7 14 4 9M21 22a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
  },
}
