async function loadHome() {
  const grid = document.getElementById("eventGrid");
  try {
    const events = await request("/events");
    grid.innerHTML = events.slice(0, 3).map(eventCard).join("");
  } catch (err) {
    grid.innerHTML = `<p class="error">${esc(err.message)}</p>`;
  }
}

loadHome();