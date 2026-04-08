function login() {
  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;

  if (user === "admin" && pass === "1234") {
    localStorage.setItem("user", user);
    window.location.href = "journal.html";
  } else {
    document.getElementById('error').innerText = "Invalid login";
  }
}

function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

function saveEntry() {
  const entry = document.getElementById('entry').value;
  let entries = JSON.parse(localStorage.getItem("entries")) || [];
  entries.push(entry);
  localStorage.setItem("entries", JSON.stringify(entries));
  displayEntries();
}
function displayEntries() {
  const container = document.getElementById('entries');
  if (!container) return;

  let entries = JSON.parse(localStorage.getItem("entries")) || [];
  container.innerHTML = "";

  entries.forEach(e => {
    const div = document.createElement('div');
    div.innerText = e;
    container.appendChild(div);
  });
}

window.onload = displayEntries;