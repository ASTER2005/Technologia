const API_URL = 'http://localhost:3000/api/clubs';

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("clubs-container");

  fetch(API_URL)
    .then(response => {
      if (!response.ok) throw new Error("Network response was not ok.");
      return response.json();
    })
    .then(data => {
      if (data.success && Array.isArray(data.clubs)) {
        data.clubs.forEach(club => {
          const card = document.createElement("div");
          card.className = "card";

          card.innerHTML = `
            <h3>${club.name}</h3>
            <p>${club.description}</p>
            <button onclick="window.location.href='admin.html'">Join Club</button>
          `;

          container.appendChild(card);
        });
      } else {
        container.innerHTML = "<p>No clubs available at the moment.</p>";
      }
    })
    .catch(error => {
      console.error("Error fetching clubs:", error);
      container.innerHTML = "<p>Unable to load clubs at the moment.</p>";
    });
});