const API_URL = 'http://localhost:3000/api/admin/events';

const eventForm = document.getElementById('eventForm');
const eventsList = document.getElementById('eventsList');

let editingEventId = null;

// Load events and display them
async function loadEvents() {
  try {
    const res = await fetch('http://localhost:3000/api/events');
    const data = await res.json();
    if (!data.success) throw new Error('Failed to fetch events');

    const events = data.events;

    if (events.length === 0) {
      eventsList.innerHTML = '<p>No events found.</p>';
      return;
    }

    eventsList.innerHTML = events
      .map(
        (event) => `
      <div class="event-item" data-id="${event._id}">
        <div class="event-title">${event.title}</div>
        <div>
          <button class="edit-btn">Edit</button>
          <button class="delete-btn" style="color: #ff4d4d; border:none; background:none; cursor:pointer;">Delete</button>
        </div>
      </div>
    `
      )
      .join('');

    // Attach edit event listeners
    document.querySelectorAll('.edit-btn').forEach((btn) =>
      btn.addEventListener('click', (e) => {
        const eventId = e.target.closest('.event-item').getAttribute('data-id');
        const event = events.find((ev) => ev._id === eventId);
        populateForm(event);
      })
    );

    // Attach delete event listeners
    document.querySelectorAll('.delete-btn').forEach((btn) =>
      btn.addEventListener('click', async (e) => {
        const eventId = e.target.closest('.event-item').getAttribute('data-id');
        if (confirm('Are you sure you want to delete this event?')) {
          try {
            const res = await fetch(`${API_URL}/${eventId}`, {
              method: 'DELETE',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
              },
            });
            if (!res.ok) throw new Error('Delete failed');
            alert('Event deleted!');
            if (editingEventId === eventId) resetForm();
            loadEvents();
          } catch (err) {
            console.error(err);
            alert('Failed to delete event');
          }
        }
      })
    );
  } catch (error) {
    console.error('Error loading events:', error);
    eventsList.innerHTML = '<p>Failed to load events.</p>';
  }
}

// Populate form fields for editing
function populateForm(event) {
  editingEventId = event._id;
  document.getElementById('eventId').value = event._id;
  document.getElementById('title').value = event.title;
  document.getElementById('date').value = event.date.split('T')[0];
  document.getElementById('location').value = event.location;
  document.getElementById('description').value = event.description;
}

// Reset form
function resetForm() {
  editingEventId = null;
  eventForm.reset();
  document.getElementById('eventId').value = '';
}

// Handle add/update form submission
eventForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const eventData = {
    title: document.getElementById('title').value.trim(),
    date: document.getElementById('date').value,
    location: document.getElementById('location').value.trim(),
    description: document.getElementById('description').value.trim()
  };

  console.log('Submitting event with data:', eventData);
  
  try {
    let res;
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    };

    if (editingEventId) {
      res = await fetch(`${API_URL}/${editingEventId}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(eventData),
      });
    } else {
      res = await fetch(API_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify(eventData),
      });
    }

    if (!res.ok) throw new Error('Save failed');

    alert(editingEventId ? 'Event updated!' : 'Event added!');
    resetForm();
    loadEvents();
  } catch (error) {
    console.error('Error saving event:', error);
    alert('Failed to save event');
  }
});

// Initial load
loadEvents();