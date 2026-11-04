export const weeklySchedule = [
  {
    day: 'Wednesday',
    time: '4–9 PM',
    price: '$19.99',
    location: 'Webster, MA',
    note: 'Walk-on airsoft, rentals available',
  },
  {
    day: 'Saturday',
    time: '11 AM–4 PM',
    price: '$29.99',
    location: 'Webster, MA',
    note: 'Walk-on airsoft, rentals available',
  },
  {
    day: 'Sunday',
    time: '11 AM–4 PM',
    price: '$29.99',
    location: 'Webster, MA',
    note: 'Walk-on airsoft, rentals available',
  },
];

export const specialEvents = [
  {
    id: 'customer-appreciation-night',
    title: 'Customer Appreciation Night',
    start: '2026-11-04T16:00:00-05:00',
    end: '2026-11-04T20:00:00-05:00',
    location: 'Webster, MA',
    description: 'Free hot dogs, s’mores, and hot apple cider. Email list members get in for $1.',
    href: 'https://www.facebook.com/advancedactionsports/upcoming_hosted_events',
  },
  {
    id: 'operation-saving-santa',
    title: 'Operation Saving Santa 2026',
    start: '2026-12-05T10:00:00-05:00',
    end: '2026-12-05T16:00:00-05:00',
    location: 'Webster, MA',
    description: 'Team Santa vs Team Elf. $29.99 with an event patch included; rentals $10.',
    href: 'https://www.facebook.com/advancedactionsports/upcoming_hosted_events',
  },
  {
    id: 'after-christmas-game',
    title: 'Annual After Christmas Game',
    start: '2026-12-26T10:00:00-05:00',
    end: '2026-12-26T16:00:00-05:00',
    location: 'Webster, MA',
    description: 'Bring the new gear. $19.99 in advance or $29.99 the day of the event.',
    href: 'https://www.facebook.com/advancedactionsports/upcoming_hosted_events',
  },
];

export function getUpcomingEvents(now = new Date()) {
  return specialEvents
    .filter((event) => new Date(event.end) >= now)
    .sort((a, b) => new Date(a.start) - new Date(b.start));
}
