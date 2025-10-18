const form = document.getElementById('verifyForm');
const API_BASE = 'http://localhost:3000/api'; // Change if deployed

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = form.elements['email'].value.trim().toLowerCase();
  const otp = form.elements['otp'].value.trim();

  if (!email || !otp) {
    alert('Please fill out both fields');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/verify-email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp })
    });

    const data = await response.json();

    if (!data.success) {
      alert(`Verification failed: ${data.message}`);
      return;
    }

    // Store the JWT token received after verification
    localStorage.setItem('token', data.token);

    window.location.href = 'dashboard.html';

  } catch (error) {
    console.error('Error:', error);
    alert('Something went wrong. Please try again.');
  }
});