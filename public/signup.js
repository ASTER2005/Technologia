const form = document.querySelector('form');
const API_BASE = 'http://localhost:3000/api';

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const fullName = form.elements['fullName'].value.trim();
  const email = form.elements['email'].value.trim();
  const password = form.elements['password'].value.trim();
  const role = form.elements['role'].value;

  if (!fullName || !email || !password || !role) {
    alert('Please fill out all fields');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, email, password, role })
    });

    const data = await response.json();

    if (!data.success) {
      alert(`Signup failed: ${data.message}`);
      return;
    }

    if (role === 'admin') {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'verify-email.html';
    }

  } catch (error) {
    console.error('Error:', error);
    alert('Something went wrong. Please try again.');
  }
});