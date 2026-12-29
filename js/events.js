// 1. Google Calendar API Configuration

const calendarId =
   '4d7e39e8c9ad44f9b230ce755c693a8113b191d35b3add3755e15e045fbd634f@group.calendar.google.com';
const maxEvents = 3;
const baseUrl = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`;

// 2. API request Parameters

const params = new URLSearchParams({
   key: apiKey,
   timeMin: new Date().toISOString(),
   singleEvents: true,
   orderBy: 'startTime',
   maxResults: maxEvents,
});

const url = `${baseUrl}?${params}`;

// 3. Event Image Mapping

const eventImages = {
   'winter carnival': '/assets/images/optomist Facebook/hockey-float.jpg',
   'santa claus parade': '/assets/images/optomist Facebook/xmas-parade.jpg',
   'christmas tree sale': '/assets/images/optomist Facebook/xmasTreeSale.jpg',
};

const defaultImage = '/assets/images/fundraisers/placeholder.png';

// 4. Event Date Formatting

function formatEventDate(event) {
   const start = event.start.dateTime || event.start.date;

   const date = new Date(start);

   if (event.start.date) {
      const endDate = new Date(event.end.date);

      endDate.setUTCDate(endDate.getUTCDate() - 1);

      if (endDate.getTime() > date.getTime()) {
         const formatter = new Intl.DateTimeFormat('en-CA', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            timeZone: 'UTC',
         });

         return formatter.formatRange(date, endDate);
      }
   }

   if (event.start.dateTime) {
      const formattedDate = date.toLocaleDateString('en-CA', {
         month: 'long',
         day: 'numeric',
         year: 'numeric',
         timeZone: 'America/Toronto',
      });

      const formattedTime = date.toLocaleTimeString('en-CA', {
         hour: 'numeric',
         minute: '2-digit',
         hour12: true,
         timeZone: 'America/Toronto',
      });

      return `${formattedDate} at ${formattedTime}`;
   }

   return date.toLocaleDateString('en-CA', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
   });
}

// 5. Ftech and Display Upcoming Events

async function fetchEvents() {
   try {
      const response = await fetch(url);

      if (!response.ok) {
         throw new Error(`Calendar request failed: ${response.status}`);
      }

      const data = await response.json();

      const events = data.items || [];
      const cards = document.querySelectorAll('.event-card');
      const noEventsMessage = document.querySelector('.no-events-message');
      noEventsMessage.textContent =
         'No upcoming events are currently scheduled. Check back soon!';
      noEventsMessage.hidden = events.length !== 0;
      cards.forEach((card, index) => {
         card.hidden = index >= events.length;
      });

      events.forEach((event, index) => {
         const card = cards[index];
         const title = card.querySelector('h3');
         const date = card.querySelector('.event-date');
         const locationElement = card.querySelector('.event-location');
         const image = card.querySelector('img');

         const location = event.location || '';
         const eventName = (event.summary || '').toLowerCase().trim();

         title.textContent = event.summary || 'Untitled Event';
         date.textContent = formatEventDate(event);

         locationElement.textContent = location;
         locationElement.hidden = !location;

         image.src = eventImages[eventName] || defaultImage;
         image.alt = '';
      });
   } catch (error) {
      console.error('Unable to load calendar events:', error);
      const cards = document.querySelectorAll('.event-card');
      const noEventsMessage = document.querySelector('.no-events-message');

      cards.forEach(card => {
         card.hidden = true;
      });

      noEventsMessage.textContent =
         'Upcoming events are temporarily unavailable. Please check back later.';
      noEventsMessage.hidden = false;
   }
}

// 6. Initialize

fetchEvents();
