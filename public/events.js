const API_URL = 'http://localhost:3000/api/events';

const eventsContainer = document.getElementById('events-container');

async function loadEvents() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const events = data.events;

    if (!events.length) {
      eventsContainer.innerHTML = '<p>No upcoming events.</p>';
      return;
    }

    eventsContainer.innerHTML = events.map(event => `
      <div class="event-card">
        <img src="${event.imageUrl}" alt="${event.title}" />
        <h3>${event.title}</h3>
        <div class="event-info">${new Date(event.date).toLocaleDateString()} | ${event.location}</div>
        <p>${event.description}</p>
        <button class="register-btn">Register</button>
      </div>
    `).join('');
  } catch (error) {
    console.error('Failed to load events:', error);
    eventsContainer.innerHTML = '<p>Failed to load events. Try again later.</p>';
  }
}

loadEvents();