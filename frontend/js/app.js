const STORAGE_KEY = "amrita_sai_arts_deleted_festivals_v1";

const roadmapGrid = document.getElementById("roadmapGrid");
const roadmapStage = document.getElementById("roadmapStage");
const pipesLayer = document.getElementById("pipesLayer");
const pipesBaseGroup = document.getElementById("pipesBaseGroup");
const pipesFlowGroup = document.getElementById("pipesFlowGroup");
const restoreBtn = document.getElementById("restoreBtn");
const editDoneBtn = document.getElementById("editDoneBtn");
const emptyRestoreBtn = document.getElementById("emptyRestoreBtn");
const deletedCountEl = document.getElementById("deletedCount");
const emptyState = document.getElementById("emptyState");
const magicAmrita = document.getElementById("magicAmrita");

// Modal elements
const detailOverlay = document.getElementById("detailOverlay");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalPhoto = document.getElementById("modalPhoto");
const modalDateBadge = document.getElementById("modalDateBadge");
const modalComingSoon = document.getElementById("modalComingSoon");
const modalTitle = document.getElementById("modalTitle");
const modalDayLine = document.getElementById("modalDayLine");
const modalDesc = document.getElementById("modalDesc");
const prepBox = document.querySelector(".prep-box");
const prepBadge = document.getElementById("prepBadge");
const prepDate = document.getElementById("prepDate");
const prepDay = document.getElementById("prepDay");
const prepNote = document.getElementById("prepNote");

let festivalsList = typeof FESTIVALS_DATA !== "undefined" ? FESTIVALS_DATA : [];
let deletedIds = loadDeletedIds();
let isEditMode = false;

function toggleEditMode(forceState) {
  isEditMode = typeof forceState === "boolean" ? forceState : !isEditMode;
  document.body.classList.toggle("edit-mode", isEditMode);
  magicAmrita.classList.toggle("is-editing", isEditMode);
  editDoneBtn.classList.toggle("hidden", !isEditMode);
}

// Map of YYYY-MM-DD -> [festival names] for all holidays in the calendar
let holidayMap = buildHolidayMap(festivalsList);

function loadDeletedIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveDeletedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...deletedIds]));
  } catch {
    // Ignore storage errors
  }
}

function parseLocalDate(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildHolidayMap(festivals) {
  const map = new Map();
  for (const fest of festivals) {
    if (!map.has(fest.date)) {
      map.set(fest.date, []);
    }
    map.get(fest.date).push(fest.name);
  }
  return map;
}

function formatReadableDate(date) {
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function formatWeekday(date) {
  return date.toLocaleDateString("en-IN", { weekday: "long" });
}

/**
 * Finds the Pre-Saturday for a festival date.
 * If that Pre-Saturday falls on any holiday in the calendar,
 * steps back 7 days to the Pre-Pre-Saturday (and so on if needed).
 */
function getPosterPrepInfo(festivalIsoDate) {
  const festDate = parseLocalDate(festivalIsoDate);
  const dow = festDate.getDay(); // 0=Sun ... 6=Sat
  const daysBack = dow === 6 ? 7 : dow + 1;

  const prep = new Date(festDate);
  prep.setDate(festDate.getDate() - daysBack);

  let stepsBack = 0;
  const skippedHolidays = [];

  while (holidayMap.has(toIsoDate(prep)) && stepsBack < 4) {
    const names = holidayMap.get(toIsoDate(prep));
    skippedHolidays.push(`${formatReadableDate(prep)} (${names[0]})`);
    prep.setDate(prep.getDate() - 7);
    stepsBack += 1;
  }

  return {
    date: prep,
    formattedDate: formatReadableDate(prep),
    dayName: formatWeekday(prep),
    isShifted: stepsBack > 0,
    stepsBack,
    skippedHolidays
  };
}

/**
 * Determines if a festival is "Coming Soon":
 * Within the next 30 days from today (inclusive),
 * or the very next upcoming festival if none are within 30 days.
 */
function getComingSoonIds(visibleFestivals) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const windowEnd = new Date(today);
  windowEnd.setDate(today.getDate() + 30);

  const soonIds = new Set();
  let nextUpcoming = null;

  for (const fest of visibleFestivals) {
    const d = parseLocalDate(fest.date);
    if (d >= today) {
      if (!nextUpcoming) nextUpcoming = fest.id;
      if (d <= windowEnd) {
        soonIds.add(fest.id);
      }
    }
  }

  if (soonIds.size === 0 && nextUpcoming) {
    soonIds.add(nextUpcoming);
  }

  return soonIds;
}

function getColumnCount() {
  const w = window.innerWidth;
  if (w >= 1080) return 4;
  if (w >= 760) return 3;
  if (w >= 480) return 2;
  return 1;
}

function renderRoadmap() {
  const visibleFestivals = festivalsList.filter((f) => !deletedIds.has(f.id));
  const comingSoonIds = getComingSoonIds(visibleFestivals);
  const cols = getColumnCount();

  roadmapGrid.style.setProperty("--cols", cols);
  roadmapGrid.innerHTML = "";

  // Update restore button
  if (deletedIds.size > 0) {
    restoreBtn.classList.remove("hidden");
    deletedCountEl.textContent = deletedIds.size;
  } else {
    restoreBtn.classList.add("hidden");
  }

  if (visibleFestivals.length === 0) {
    roadmapStage.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }

  roadmapStage.classList.remove("hidden");
  emptyState.classList.add("hidden");

  // Place items in serpentine grid order while keeping their true sequence index
  visibleFestivals.forEach((fest, index) => {
    const row = Math.floor(index / cols);
    const posInRow = index % cols;
    const isReversedRow = row % 2 === 1;
    const gridCol = isReversedRow ? cols - posInRow : posInRow + 1;
    const gridRow = row + 1;

    const box = document.createElement("div");
    box.className = "fest-box";
    if (comingSoonIds.has(fest.id)) {
      box.classList.add("is-coming-soon");
    }
    box.style.gridColumn = String(gridCol);
    box.style.gridRow = String(gridRow);
    box.dataset.seq = String(index);
    box.setAttribute("tabindex", "0");
    box.setAttribute("role", "button");
    box.setAttribute("aria-label", `${fest.name}, ${fest.label}`);

    const top = document.createElement("div");
    top.className = "fest-box-top";

    const dateSpan = document.createElement("span");
    dateSpan.className = "fest-date";
    const [dayNum, monthAbbr] = fest.label.split(" ");
    const dayNumEl = document.createElement("span");
    dayNumEl.className = "fest-date-day";
    dayNumEl.textContent = dayNum;
    const monthEl = document.createElement("span");
    monthEl.className = "fest-date-month";
    monthEl.textContent = monthAbbr;
    dateSpan.appendChild(dayNumEl);
    dateSpan.appendChild(monthEl);

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.type = "button";
    delBtn.title = "Remove from roadmap";
    delBtn.setAttribute("aria-label", `Remove ${fest.name}`);
    delBtn.textContent = "×";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deletedIds.add(fest.id);
      saveDeletedIds();
      renderRoadmap();
    });

    top.appendChild(dateSpan);
    top.appendChild(delBtn);

    const nameEl = document.createElement("div");
    nameEl.className = "fest-name";
    nameEl.textContent = fest.name;

    box.appendChild(top);
    box.appendChild(nameEl);

    if (comingSoonIds.has(fest.id)) {
      const soon = document.createElement("span");
      soon.className = "coming-soon-pill";
      soon.textContent = "Coming Soon";
      box.appendChild(soon);
    }

    box.addEventListener("click", () => openModal(fest, comingSoonIds.has(fest.id)));
    box.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(fest, comingSoonIds.has(fest.id));
      }
    });

    roadmapGrid.appendChild(box);
  });

  requestAnimationFrame(drawPipes);
}

function drawPipes() {
  pipesBaseGroup.innerHTML = "";
  pipesFlowGroup.innerHTML = "";

  const boxes = Array.from(roadmapGrid.querySelectorAll(".fest-box")).sort(
    (a, b) => Number(a.dataset.seq) - Number(b.dataset.seq)
  );

  if (boxes.length < 2) return;

  const stageRect = roadmapStage.getBoundingClientRect();
  pipesLayer.setAttribute("viewBox", `0 0 ${stageRect.width} ${stageRect.height}`);

  for (let i = 0; i < boxes.length - 1; i++) {
    const a = boxes[i].getBoundingClientRect();
    const b = boxes[i + 1].getBoundingClientRect();

    const ax = a.left - stageRect.left + a.width / 2;
    const ay = a.top - stageRect.top + a.height / 2;
    const bx = b.left - stageRect.left + b.width / 2;
    const by = b.top - stageRect.top + b.height / 2;

    const sameRow = Math.abs(ay - by) < 20;
    let d = "";

    if (sameRow) {
      d = `M ${ax} ${ay} L ${bx} ${by}`;
    } else {
      // Smooth curved turn from end of one row to start of the next
      const midY = (ay + by) / 2;
      d = `M ${ax} ${ay} C ${ax} ${midY}, ${bx} ${midY}, ${bx} ${by}`;
    }

    const basePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    basePath.setAttribute("d", d);
    basePath.setAttribute("class", "pipe-base");
    pipesBaseGroup.appendChild(basePath);

    const flowPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    flowPath.setAttribute("d", d);
    flowPath.setAttribute("class", "pipe-flow");
    pipesFlowGroup.appendChild(flowPath);
  }
}

const WIKI_TOPIC_MAP = {
  "new-years-day": "New_Year's_Day",
  "makar-sankranti": "Makar_Sankranti",
  "pongal": "Pongal_(festival)",
  "guru-govind-singh-jayanti": "Guru_Gobind_Singh",
  "republic-day": "Republic_Day_(India)",
  "ramadan-start": "Ramadan",
  "vasant-panchami": "Vasant_Panchami",
  "shivaji-jayanti": "Shivaji",
  "guru-ravidas-jayanti": "Ravidas",
  "maharishi-dayanand-saraswati-jayanti": "Dayananda_Saraswati",
  "jamat-ul-vida": "Jumu'atul-Wida",
  "maha-shivaratri": "Maha_Shivaratri",
  "ramzan-id": "Eid_al-Fitr",
  "holi": "Holi",
  "dolyatra": "Dol_Purnima",
  "holika-dahana": "Holika_Dahan",
  "good-friday": "Good_Friday",
  "easter-day": "Easter",
  "chaitra-sukhladi": "Chaitra_Navratri",
  "ugadi": "Ugadi",
  "gudi-padwa": "Gudi_Padwa",
  "cheti-chand": "Cheti_Chand",
  "vaisakhi": "Vaisakhi",
  "vishu": "Vishu",
  "mesadi": "Puthandu",
  "ambedkar-jayanti": "B._R._Ambedkar",
  "rama-navami": "Rama_Navami",
  "bahag-bihu": "Bohag_Bihu",
  "vaisakhadi": "Pohela_Boishakh",
  "mahavir-jayanti": "Mahavir_Jayanti",
  "birthday-of-rabindranath": "Rabindranath_Tagore",
  "bakrid": "Eid_al-Adha",
  "buddha-purnima": "Buddha's_Birthday",
  "muharram-ashura": "Ashura",
  "rath-yatra": "Ratha_Yatra",
  "independence-day": "Independence_Day_(India)",
  "milad-un-nabi": "Mawlid",
  "parsi-new-year": "Nowruz",
  "raksha-bandhan": "Raksha_Bandhan",
  "janmashtami": "Krishna_Janmashtami",
  "janmashtami-smarta": "Krishna_Janmashtami",
  "ganesh-chaturthi": "Ganesh_Chaturthi",
  "onam": "Onam",
  "sharad-navratri": "Navaratri",
  "gandhi-jayanti": "Mahatma_Gandhi",
  "durga-puja-start": "Durga_Puja",
  "maha-saptami": "Durga_Puja",
  "maha-ashtami": "Durga_Puja",
  "maha-navami": "Durga_Puja",
  "dussehra": "Vijayadashami",
  "valmiki-jayanti": "Valmiki",
  "karaka-chaturthi": "Karva_Chauth",
  "naraka-chaturdasi": "Naraka_Chaturdashi",
  "diwali": "Diwali",
  "govardhan-puja": "Govardhan_Puja",
  "bhai-duj": "Bhai_Dooj",
  "chhat-puja": "Chhath",
  "guru-nanak-jayanti": "Guru_Nanak_Gurpurab",
  "guru-tegh-bahadur": "Guru_Tegh_Bahadur",
  "hazarat-ali-birthday": "Ali",
  "christmas-eve": "Christmas_Eve",
  "christmas": "Christmas"
};

const photoCache = new Map();
let activeModalRequestId = 0;

async function fetchFestivalPhoto(fest) {
  if (photoCache.has(fest.id)) {
    return photoCache.get(fest.id);
  }

  const topic = WIKI_TOPIC_MAP[fest.id] || fest.name.replace(/\s+/g, "_");
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`
    );
    if (res.ok) {
      const data = await res.json();
      const url = data?.originalimage?.source || data?.thumbnail?.source || null;
      if (url) {
        photoCache.set(fest.id, url);
        return url;
      }
    }
  } catch {
    // Fallback to search below
  }

  try {
    const searchRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
        fest.name
      )}&gsrlimit=1&prop=pageimages&piprop=original|thumbnail&pithumbsize=700&format=json&origin=*`
    );
    if (searchRes.ok) {
      const sData = await searchRes.json();
      const pages = sData?.query?.pages ? Object.values(sData.query.pages) : [];
      const url = pages[0]?.original?.source || pages[0]?.thumbnail?.source || null;
      if (url) {
        photoCache.set(fest.id, url);
        return url;
      }
    }
  } catch {
    // Ignore network errors
  }

  return null;
}

async function openModal(fest, isComingSoon) {
  const festDate = parseLocalDate(fest.date);
  const prep = getPosterPrepInfo(fest.date);
  const photoWrap = document.getElementById("modalPhotoWrap");

  modalDateBadge.textContent = formatReadableDate(festDate);
  modalTitle.textContent = fest.name;
  modalDayLine.textContent = formatWeekday(festDate);
  modalDesc.textContent = fest.description;

  if (isComingSoon) {
    modalComingSoon.classList.remove("hidden");
  } else {
    modalComingSoon.classList.add("hidden");
  }

  prepDate.textContent = prep.formattedDate;
  prepDay.textContent = prep.dayName;

  if (prep.isShifted) {
    prepBox.classList.add("is-shifted");
    prepBadge.textContent = prep.stepsBack === 1 ? "Pre-Pre-Saturday" : `Shifted (${prep.stepsBack + 1} wks prior)`;
    prepNote.textContent = `Holiday on Pre-Saturday (${prep.skippedHolidays.join(", ")}), moved to earlier Saturday.`;
    prepNote.classList.remove("hidden");
  } else {
    prepBox.classList.remove("is-shifted");
    prepBadge.textContent = "Pre-Saturday";
    prepNote.textContent = "";
    prepNote.classList.add("hidden");
  }

  detailOverlay.classList.remove("hidden");
  modalCloseBtn.focus();

  // Fetch real-time festival photograph
  const reqId = ++activeModalRequestId;
  photoWrap.classList.remove("hidden");
  modalPhoto.classList.add("is-loading");
  modalPhoto.removeAttribute("src");
  modalPhoto.alt = fest.name;

  const photoUrl = await fetchFestivalPhoto(fest);
  if (reqId !== activeModalRequestId) return;

  if (photoUrl) {
    modalPhoto.onload = () => modalPhoto.classList.remove("is-loading");
    modalPhoto.onerror = () => photoWrap.classList.add("hidden");
    modalPhoto.src = photoUrl;
  } else {
    photoWrap.classList.add("hidden");
  }
}

function closeModal() {
  detailOverlay.classList.add("hidden");
}

function restoreAll() {
  deletedIds.clear();
  saveDeletedIds();
  renderRoadmap();
}

modalCloseBtn.addEventListener("click", closeModal);
detailOverlay.addEventListener("click", (e) => {
  if (e.target === detailOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detailOverlay.classList.contains("hidden")) {
    closeModal();
  }
});

magicAmrita.addEventListener("click", () => toggleEditMode());
editDoneBtn.addEventListener("click", () => toggleEditMode(false));
restoreBtn.addEventListener("click", restoreAll);
emptyRestoreBtn.addEventListener("click", restoreAll);
window.addEventListener("resize", () => {
  renderRoadmap();
});

async function initApp() {
  if (window.location.protocol.startsWith("http")) {
    try {
      const res = await fetch("/api/festivals");
      if (res.ok) {
        const apiData = await res.json();
        if (Array.isArray(apiData) && apiData.length > 0) {
          festivalsList = apiData;
          holidayMap = buildHolidayMap(festivalsList);
        }
      }
    } catch {
      // Fallback to client-side FESTIVALS_DATA
    }
  }
  renderRoadmap();
}

initApp();
