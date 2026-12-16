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


const calendarId = 'c_e2eafebe00cd4edadb3af1264a98e9d84e9cd777fba9f55d957be31f7a45487a@group.calendar.google.com';

function calendarEmbed(mode, height) {
  const params = new URLSearchParams({
    height: String(height),
    wkst: '2',
    ctz: 'America/New_York',
    mode,
    showTitle: '0',
    showPrint: '0',
    showCalendars: '0',
    showTz: '0',
    showTabs: '0',
    title: 'AAS Events',
    src: calendarId,
    color: '#f09300',
  });
  return `https://calendar.google.com/calendar/embed?${params}`;
}

export const calendarEmbeds = {
  month: calendarEmbed('MONTH', 600),
  agenda: calendarEmbed('AGENDA', 400),
};
