// River Club is a local example. Membership entry and a seat reservation
// are independent, and a retried delivery never creates a second booking.
export type ClubEvent = 'reserve' | 'miss' | 'retry' | 'reset' | 'valid' | 'expired'
type ClubState = {
  booking: 'open' | 'confirmed' | 'queued'
  attempts: number
  pass: 'idle' | 'valid' | 'expired'
}

export function startClub(): ClubState {
  return { booking: 'open', attempts: 0, pass: 'idle' }
}

export function clubEvent(state: ClubState, event: ClubEvent): ClubState {
  switch (event) {
    case 'reserve':
      return state.booking === 'open' ? { ...state, booking: 'confirmed', attempts: 1 } : state
    case 'miss':
      return state.booking === 'confirmed' ? { ...state, booking: 'queued' } : state
    case 'retry':
      return state.booking === 'queued' ? { ...state, booking: 'confirmed', attempts: state.attempts + 1 } : state
    case 'valid':
    case 'expired':
      return { ...state, pass: event }
    case 'reset':
      return startClub()
  }
}

export function clubSnapshot({ booking, attempts, pass }: ClubState) {
  const booked = booking !== 'open'
  return {
    booked,
    occupied: booked ? 12 : 11,
    waitlist: booked ? 2 : 3,
    queued: booking === 'queued',
    attempts,
    pass,
    bookingId: booked ? 'RC-1812' : null,
  }
}
