const user = getUser();
if (!user) window.location.href = "login.html"; // login page is added in branch 2

function regRow(r) {
  const who = user.role === "admin" ? esc(r.user_name) + "<br>" : "";
  return `
    <div class="list-item">
      <div>
        <strong>${esc(r.title)}</strong>
        <p class="small muted">${esc(r.date)} - ${esc(r.venue)}</p>
      </div>
      <div class="small muted right">
        ${who}${new Date(r.created_at).toLocaleDateString()}
      </div>
    </div>`;
}

async function loadDashboard() {
  document.getElementById("profile").innerHTML = `
    <h3>${esc(user.name)}</h3>
    <p class="muted">${esc(user.role)}</p>
    <p class="small">${esc(user.email)}</p>`;

  const list = document.getElementById("regList");
  try {
    const regs = await request("/registrations");
    document.getElementById("count").textContent = regs.length;
    list.innerHTML = regs.length
      ? regs.map(regRow).join("")
      : `<p class="muted pad">No registrations yet.</p>`;
  } catch (err) {
    list.innerHTML = `<p class="error pad">${esc(err.message)}</p>`;
  }
}

if (user) loadDashboard();