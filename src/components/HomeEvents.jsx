import { getUpcomingEvents } from '../data/events.js';
import '../styles/home-events.css';

export default function HomeEvents() {
  const events = getUpcomingEvents().slice(0, 3);
  if (!events.length) return null;

  return (
    <section className="home-events" aria-labelledby="home-events-heading">
      <div className="container">
        <div className="home-events-head">
          <div>
            <h2 id="home-events-heading">Upcoming Events</h2>
            <p>Special games, themed events, and open play at both fields.</p>
          </div>
          <a className="btn btn-secondary" href="/events/">View All Events</a>
        </div>
        <div className="home-events-grid">
          {events.map((event) => {
            const start = new Date(event.start);
            const end = new Date(event.end);
            const month = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'America/New_York' }).format(start).toUpperCase();
            const day = new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: 'America/New_York' }).format(start);
            const date = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'America/New_York' }).format(start);
            const timeFormatter = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' });
            const time = `${timeFormatter.format(start)}–${timeFormatter.format(end)}`;

            return (
              <a className="home-event" href={event.href} target="_blank" rel="noreferrer noopener" key={event.id}>
                <span className="home-event-date" aria-hidden="true">
                  <span>{month}</span>
                  <strong>{day}</strong>
                </span>
                <span className="home-event-body">
                  <span className="home-event-title">{event.title}</span>
                  <span className="home-event-meta">{date} · {time} · {event.location}</span>
                  <span className="home-event-cta">Event details <span aria-hidden="true">→</span></span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
