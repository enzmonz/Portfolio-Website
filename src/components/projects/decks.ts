/**
 * Content for LayeredChapter: two cards that slide out from behind the screen
 * and a few floating chips. Cards recreate details visible in the project's own
 * screenshots; chips restate facts from src/data/projects.ts.
 */
export interface DeckCard {
  kicker: string;
  title: string;
  sub?: string;
  /** Draws a full meter under the title (the enemy HP bar). */
  meter?: boolean;
}

export interface Deck {
  theme: 'hospital' | 'resto' | 'pixel';
  /** Slides out above the screen. */
  top: DeckCard;
  /** Slides out below the screen. */
  bottom: DeckCard;
  flow: { label: string; steps: string[] };
  facts: [string, string, string];
}

export const decks: Record<string, Deck> = {
  'hospital-outpatient-database': {
    theme: 'hospital',
    top: { kicker: 'Outpatient visit', title: 'Appointment', sub: 'Consultation · Billing' },
    bottom: { kicker: 'Patient portal', title: 'My records', sub: 'Visits and bookings' },
    flow: {
      label: 'Visit',
      steps: ['appointment → consultation', 'consultation → lab request', 'consultation → billing'],
    },
    facts: ['Role-based access', 'Audit trail', 'Conflict checks'],
  },
  'resto-rant': {
    theme: 'resto',
    top: { kicker: 'Tables', title: 'D18 + D19', sub: '12 guests' },
    bottom: { kicker: 'Reservation held', title: 'Nov 16 · 12:00 PM', sub: 'Pending review' },
    flow: { label: 'Booking', steps: ['choose a date', 'choose tables', 'staff review'] },
    facts: ['Overlap protection', 'Price snapshots', 'Role-based access'],
  },
  'pixel-legends-ng-maynila': {
    theme: 'pixel',
    top: { kicker: 'World', title: 'Stage 1', sub: 'Boss in 9' },
    bottom: { kicker: 'Duwende', title: '18 / 18', meter: true },
    flow: { label: 'Turn', steps: ['choose a hero', 'solve the question', 'attack'] },
    facts: ['World mode', 'Infinite mode', 'Local saves'],
  },
};
