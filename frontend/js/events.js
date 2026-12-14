async function loadEvents() {
  try {
    const events = await request("/events");
    document.getElementById("eventGrid").innerHTML = events.map(eventCard).join("");
  } catch (err) {
    document.getElementById("message").textContent = err.message;
  }
}

loadEvents();