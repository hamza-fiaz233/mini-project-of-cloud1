const id = new URLSearchParams(window.location.search).get("id");

async function loadDetails() {
  const box = document.getElementById("eventBox");
  if (!id) {
    box.innerHTML = `<p class="error">Event not found.</p>`;
    return;
  }

  try {
    const e = await request(`/events/${id}`);
    box.innerHTML = `
      <span class="tag">${esc(e.category)}</span>
      <h1>${esc(e.title)}</h1>
      <p class="muted">${esc(e.description)}</p>
      <p><strong>Date:</strong> ${esc(e.date)}</p>
      <p><strong>Venue:</strong> ${esc(e.venue)}</p>
      <p><strong>Capacity:</strong> ${esc(e.capacity)}</p>
      <p id="regMsg"></p>
      <button id="regBtn" class="btn" style="max-width: 220px; margin-top: 12px;">Register for Event</button>
    `;

    document.getElementById("regBtn").addEventListener("click", registerEvent);
  } catch (err) {
    box.innerHTML = `<p class="error">${esc(err.message)}</p>`;
  }
}

async function registerEvent() {
  const user = getUser();
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  const msg = document.getElementById("regMsg");
  const btn = document.getElementById("regBtn");
  try {
    await request("/registrations", {
      method: "POST",
      body: JSON.stringify({ event_id: Number(id) })
    });
    msg.className = "success";
    msg.textContent = "Successfully registered for this event!";
    btn.disabled = true;
    btn.textContent = "Registered";
  } catch (err) {
    msg.className = "error";
    msg.textContent = err.message;
  }
}

loadDetails();