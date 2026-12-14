function renderLayout() {
  const user = getUser();
  const authLinks = user
    ? `<a href="dashboard.html">Dashboard</a>
       <button class="btn-light" onclick="logout()">Logout</button>`
    : `<a href="login.html">Login</a>
       <a href="signup.html" class="btn-light">Sign up</a>`;

  document.getElementById("navbar").innerHTML = `
    <nav class="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="brand">Campus Events</a>
        <div class="nav-links">
          <a href="index.html">Home</a>
          <a href="events.html">Events</a>
          ${authLinks}
        </div>
      </div>
    </nav>`;

  document.getElementById("footer").innerHTML = `
    <footer class="footer">
      <p>Campus Event Management System</p>
      <p>Built by Hamza Fiaz, Sidra Iqbal and Areej Fatima</p>
    </footer>`;
}

function eventCard(e) {
  return `
    <div class="card">
      <span class="tag">${esc(e.category)}</span>
      <h3>${esc(e.title)}</h3>
      <p class="muted grow">${esc(e.description)}</p>
      <p class="small">Date: ${esc(e.date)}<br>Venue: ${esc(e.venue)}</p>
      <a class="btn" href="event-details.html?id=${e.id}">View Details</a>
    </div>`;
}

document.addEventListener("DOMContentLoaded", renderLayout);