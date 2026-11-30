
const defaults = [
  ["Profile 1","🦊","#6245a5"],
  ["Profile 2","🐼","#267b91"],
  ["Profile 3","🐯","#a34c37"],
  ["Profile 4","🐸","#45875c"],
  ["Profile 5","🐱","#a14e82"],
  ["Profile 6","🐻","#8b693f"]
];

let profiles = JSON.parse(
  localStorage.getItem("sfProfiles") || "null"
) || defaults.map(p => ({
  name:p[0], avatar:p[1], color:p[2], pin:""
}));

let selected = 0;

function showPage(id) {
  ["profiles","home","manager","pinBox"].forEach(page => {
    document.getElementById(page).hidden = page !== id;
  });
}

function showProfiles() {
  renderProfiles();
  showPage("profiles");
}

function renderProfiles() {
  document.getElementById("brand").textContent =
    localStorage.getItem("sfTitle") || "STREAMFLIX";

  const grid = document.getElementById("profileGrid");
  grid.innerHTML = "";

  profiles.forEach((p,i) => {
    const item = document.createElement("div");
    item.className = "profile";

    const avatar = document.createElement("div");
    avatar.className = "avatar " +
      (localStorage.getItem("sfDecoration") || "none");
    avatar.style.background = p.color;
    avatar.textContent = p.avatar;

    const name = document.createElement("p");
    name.textContent = p.name;

    const lock = document.createElement("small");
    lock.textContent = p.pin ? "🔒 PIN" : "";

    item.append(avatar,name,lock);
    item.onclick = () => chooseProfile(i);
    grid.appendChild(item);
  });
}

function chooseProfile(i) {
  selected = i;

  if (profiles[i].pin) {
    document.getElementById("pinName").textContent =
      profiles[i].name;
    document.getElementById("pinInput").value = "";
    document.getElementById("pinError").textContent = "";
    showPage("pinBox");
  } else {
    enterProfile();
  }
}

function checkPin() {
  if (document.getElementById("pinInput").value ===
      profiles[selected].pin) {
    enterProfile();
  } else {
    document.getElementById("pinError").textContent =
      "PIN tidak betul. Cuba lagi.";
  }
}

function closePin() {
  showProfiles();
}

function enterProfile() {
  document.getElementById("welcome").textContent =
    "Selamat datang, " + profiles[selected].name;
  showPage("home");
}

function openManager() {
  const code = prompt("Kod pengurusan demo:");
  if (code !== "2468") {
    alert("Kod tidak betul.");
    return;
  }

  document.getElementById("siteName").value =
    localStorage.getItem("sfTitle") || "STREAMFLIX";

  document.getElementById("decoration").value =
    localStorage.getItem("sfDecoration") || "none";

  renderEditor();
  showPage("manager");
}

function renderEditor() {
  const area = document.getElementById("editProfiles");
  area.innerHTML = "";

  profiles.forEach((p,i) => {
    const div = document.createElement("div");
    div.className = "editor";

    div.innerHTML = `
      <h3>Profil ${i+1}</h3>
      <label>Nama</label>
      <input id="name${i}" maxlength="18">
      <label>Avatar emoji</label>
      <input id="avatar${i}" maxlength="4">
      <label>PIN (kosong jika tiada)</label>
      <input id="pin${i}" type="password"
        inputmode="numeric" maxlength="8">
      <label>Warna</label>
      <input id="color${i}" type="color">
    `;

    area.appendChild(div);

    document.getElementById("name"+i).value = p.name;
    document.getElementById("avatar"+i).value = p.avatar;
    document.getElementById("pin"+i).value = p.pin;
    document.getElementById("color"+i).value = p.color;
  });
}

function saveProfiles() {
  profiles = profiles.map((p,i) => ({
    name:document.getElementById("name"+i).value.trim()
      || "Profile "+(i+1),
    avatar:document.getElementById("avatar"+i).value.trim()
      || "🙂",
    pin:document.getElementById("pin"+i).value.trim(),
    color:document.getElementById("color"+i).value
  }));

  localStorage.setItem("sfProfiles",JSON.stringify(profiles));
  localStorage.setItem("sfTitle",
    document.getElementById("siteName").value.trim()
      || "STREAMFLIX");
  localStorage.setItem("sfDecoration",
    document.getElementById("decoration").value);

  alert("Perubahan berjaya disimpan!");
  showProfiles();
}

renderProfiles();
showPage("profiles");
