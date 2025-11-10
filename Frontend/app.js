// ✅ Backend API base URL
const API = "http://localhost:5000/api";

// ✅ Local MP3 songs (add more by adding filenames here)
const localSongs = [
  "Boom Boom(KoshalWorld.Com).mp3",
  "Boyfriend - Karan Aujla.mp3",
  "For A Reason - Karan Aujla.mp3"
];

// ✅ Load local MP3 songs into the player
function loadLocalSongFiles() {
  const container = document.getElementById("songs");

  localSongs.forEach(filename => {
    const title = filename
      .replace(".mp3", "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, c => c.toUpperCase());

    const div = document.createElement("div");
    div.className = "song-item";
    div.innerHTML = title;

    div.onclick = () => {
      document.getElementById("audio").src = `songs/${filename}`;
      document.getElementById("audio").play();
    };

    container.appendChild(div);
  });
}

// ✅ Signup Function
async function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "player.html";
  } else {
    document.getElementById("msg").innerText = data.message;
  }
}

// ✅ Login Function
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "player.html";
  } else {
    document.getElementById("msg").innerText = data.message;
  }
}

// ✅ Logout Function
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}
