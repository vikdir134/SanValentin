// ===== Música =====
const bgMusic = document.getElementById("bgMusic");

function startMusic() {
  if (!bgMusic) return;
  bgMusic.volume = 0.35; // volumen suave
  bgMusic.play().catch(() => {});
}

// ===== Config =====
const PHONE_RAW = "933743167";
const COUNTRY_CODE = "51";
const PHONE_WA = COUNTRY_CODE + PHONE_RAW;

// ===== Elements =====
const screenQuestion = document.getElementById("screenQuestion");
const screenPlan = document.getElementById("screenPlan");

const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");
const hintNo = document.getElementById("hintNo");

const planForm = document.getElementById("planForm");
const slot = document.getElementById("slot");
const time = document.getElementById("time");
const back = document.getElementById("back");

// ===== Lógica: NO hace crecer el SÍ =====
let noCount = 0;

btnNo.addEventListener("click", () => {
  noCount++;

  const scale = Math.min(1 + noCount * 0.25, 6);
  btnYes.style.transform = `scale(${scale})`;

  const frases = [
    "¿Segura? 😳",
    "Piénsalo otra vez 🙃",
    "Ya pue amorsooooonn",
    "No acepto ese No ;(",
    "Tasumaleeeee",
    "Última oportunidad 😳👉👈"
  ];
  hintNo.textContent = frases[Math.min(noCount - 1, frases.length - 1)];

  if (noCount >= 8) {
    btnYes.classList.add("fullscreenYes");
    btnYes.textContent = "SÍ 💖💖💖";
  }
});

// ===== Al presionar SÍ =====
btnYes.addEventListener("click", () => {
  startMusic(); // 🎵 AQUÍ SUENA SÍ O SÍ

  btnYes.classList.remove("fullscreenYes");
  btnYes.style.transform = "";
  btnYes.textContent = "Sí 💗";
  noCount = 0;
  hintNo.textContent = "Cuidado con el NO xd";

  screenQuestion.classList.add("hidden");
  screenPlan.classList.remove("hidden");
});

// ===== Volver =====
back.addEventListener("click", () => {
  screenPlan.classList.add("hidden");
  screenQuestion.classList.remove("hidden");
});

// ===== Helpers hora =====
function to12h(hhmm) {
  const [hhStr, mm] = hhmm.split(":");
  let hh = Number(hhStr);

  let period = "am";
  if (hh === 0) hh = 12;
  else if (hh === 12) period = "pm";
  else if (hh > 12) { hh -= 12; period = "pm"; }

  return { text: `${String(hh).padStart(2,"0")}:${mm}`, period };
}

function periodBySlot(slotValue) {
  return slotValue === "mañana" ? "am" : "pm";
}

// ===== Enviar a WhatsApp =====
planForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const slotValue = slot.value;
  const timeValue = time.value;
  if (!slotValue || !timeValue) return;

  const t12 = to12h(timeValue);
  const ampm = periodBySlot(slotValue);

  const momento = slotValue === "mañana" ? "en la mañana" : "en la tarde";
  const horaBonita = `${t12.text} ${ampm}`;

  const msg = `Holi amorsin acepto ser tu San Valentín, nos vemos ${momento} a las ${horaBonita}`;

  const url = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
});
