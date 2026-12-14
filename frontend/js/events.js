let allEvents = [];

function renderFiltered() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const cat = document.getElementById("categoryFilter").value;

  const filtered = allEvents.filter((e) => {
    const matchesText =
      e.title.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q);
    const matchesCat = !cat || e.category === cat;
    return matchesText && matchesCat;
  });

  const grid = document.getElementById("eventGrid");
  grid.innerHTML = filtered.length
    ? filtered.map(eventCard).join("")
    : `<p class="muted">No matching events found.</p>`;
}

async function loadEvents() {
  try {
    allEvents = await request("/events");
    renderFiltered();
  } catch (err) {
    document.getElementById("message").textContent = err.message;
  }
}

document.getElementById("searchInput").addEventListener("input", renderFiltered);
document.getElementById("categoryFilter").addEventListener("change", renderFiltered);

loadEvents();