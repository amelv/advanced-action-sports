import { calendarEmbeds } from '../data/events.js';
import '../styles/home-events.css';

export default function HomeEvents() {
  return (
    <section className="home-events" aria-labelledby="home-events-heading">
      <div className="container home-events-inner">
        <div className="home-events-copy">
          <h2 id="home-events-heading">Upcoming Events</h2>
          <p>Special games, themed events, and open play at Webster and Granville. See what&apos;s next on our public calendar.</p>
          <a className="btn btn-primary" href="/events/">View Full Calendar</a>
        </div>
        <div className="home-events-calendar">
          <iframe
            src={calendarEmbeds.agenda}
            title="Upcoming events from Advanced Action Sports on Google Calendar"
            width="100%"
            height="400"
            frameBorder="0"
            scrolling="no"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
