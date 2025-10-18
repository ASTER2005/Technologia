const clubForm = document.getElementById('clubForm');
const clubsList = document.getElementById('clubsList');
let editingClubId = null;

const CLUBS_API_URL = 'http://localhost:3000/api/admin/clubs';

// Fetch and display clubs
async function loadClubs() {
  try {
    const res = await fetch(CLUBS_API_URL);
    const data = await res.json();
    if (!data.success) throw new Error('Failed to fetch clubs');

    const clubs = data.clubs;

    if (clubs.length === 0) {
      clubsList.innerHTML = '<p>No clubs found.</p>';
      return;
    }

    clubsList.innerHTML = clubs
      .map(club => `
        <div class="club-item" data-id="${club._id}">
          <div class="club-name">${club.name}</div>
          <div>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn" style="color: #ff4d4d; border:none; background:none; cursor:pointer;">Delete</button>
          </div>
        </div>
      `)
      .join('');

    // Attach edit event listeners
    document.querySelectorAll('.edit-btn').forEach((btn) =>
      btn.addEventListener('click', (e) => {
        const clubId = e.target.closest('.club-item').getAttribute('data-id');
        const club = clubs.find((cl) => cl._id === clubId);
        populateClubForm(club);
      })
    );

    // Attach delete event listeners
    document.querySelectorAll('.delete-btn').forEach((btn) =>
      btn.addEventListener('click', async (e) => {
        const clubId = e.target.closest('.club-item').getAttribute('data-id');
        if (confirm('Are you sure you want to delete this club?')) {
          try {
            const res = await fetch(`${CLUBS_API_URL}/${clubId}`, {
              method: 'DELETE',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
              },
            });
            if (!res.ok) throw new Error('Delete failed');
            alert('Club deleted!');
            loadClubs();
          } catch (err) {
            console.error(err);
            alert('Failed to delete club');
          }
        }
      })
    );
  } catch (error) {
    console.error('Error loading clubs:', error);
    clubsList.innerHTML = '<p>Failed to load clubs.</p>';
  }
}

// Populate club form for editing
function populateClubForm(club) {
  editingClubId = club._id;
  document.getElementById('clubId').value = club._id;
  document.getElementById('clubName').value = club.name;
  document.getElementById('clubDescription').value = club.description;
}

// Reset club form
function resetClubForm() {
  editingClubId = null;
  clubForm.reset();
}

// Handle club form submission
clubForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const clubData = {
    name: document.getElementById('clubName').value.trim(),
    description: document.getElementById('clubDescription').value.trim(),
  };

  let res;
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
  };

  if (editingClubId) {
    res = await fetch(`${CLUBS_API_URL}/${editingClubId}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(clubData),
    });
  } else {
    res = await fetch(CLUBS_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(clubData),
    });
  }

  if (!res.ok) throw new Error('Save failed');
  alert(editingClubId ? 'Club updated!' : 'Club added!');
  resetClubForm();
  loadClubs();
});

// Initial load
loadClubs();