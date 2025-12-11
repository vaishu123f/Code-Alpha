/* Simple Fitness Tracker App
   - stores entries in localStorage under key "fitness_entries"
   - each entry: { id, date (YYYY-MM-DD), type, duration, steps, calories }
*/

const STORAGE_KEY = "fitness_entries";

const entryForm = document.getElementById("entryForm");
const dateInput = document.getElementById("date");
const typeInput = document.getElementById("type");
const durationInput = document.getElementById("duration");
const stepsInput = document.getElementById("steps");
const caloriesInput = document.getElementById("calories");
const logTbody = document.querySelector("#logTable tbody");
const todayDuration = document.getElementById("todayDuration");
const todaySteps = document.getElementById("todaySteps");
const todayCalories = document.getElementById("todayCalories");
const clearBtn = document.getElementById("clearBtn");
const canvas = document.getElementById("weekChart");
const ctx = canvas.getContext("2d");

let entries = loadEntries();
renderAll();

// set default date to today
dateInput.value = (new Date()).toISOString().slice(0,10);

entryForm.addEventListener("submit", (e)=>{
  e.preventDefault();
  const entry = {
    id: Date.now().toString(),
    date: dateInput.value,
    type: typeInput.value,
    duration: parseInt(durationInput.value||"0",10),
    steps: parseInt(stepsInput.value||"0",10),
    calories: parseInt(caloriesInput.value||"0",10)
  };
  entries.push(entry);
  saveEntries();
  renderAll();
  entryForm.reset();
  dateInput.value = (new Date()).toISOString().slice(0,10);
});

clearBtn.addEventListener("click", ()=>{
  if(!confirm("Clear all entries? This cannot be undone.")) return;
  entries = [];
  saveEntries();
  renderAll();
});

function saveEntries(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function loadEntries(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    console.error("Failed to load entries", e);
    return [];
  }
}

function renderAll(){
  renderLog();
  renderTodaySummary();
  renderWeekChart();
}

function renderLog(){
  logTbody.innerHTML = "";
  // sort descending by date then time
  const sorted = [...entries].sort((a,b)=>{
    if(a.date === b.date) return parseInt(b.id,10)-parseInt(a.id,10);
    return b.date.localeCompare(a.date);
  });
  for(const en of sorted){
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${en.date}</td>
      <td>${escapeHtml(en.type)}</td>
      <td>${en.duration}</td>
      <td>${en.steps}</td>
      <td>${en.calories}</td>
      <td>
        <button class="action-btn" data-id="${en.id}">Delete</button>
      </td>
    `;
    logTbody.appendChild(tr);
  }
  // attach delete handlers
  logTbody.querySelectorAll(".action-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.getAttribute("data-id");
      if(!confirm("Delete this entry?")) return;
      entries = entries.filter(x=> x.id !== id);
      saveEntries();
      renderAll();
    });
  });
}

function renderTodaySummary(){
  const today = (new Date()).toISOString().slice(0,10);
  const todays = entries.filter(e => e.date === today);
  const totalDuration = sumField(todays, "duration");
  const totalSteps = sumField(todays, "steps");
  const totalCalories = sumField(todays, "calories");
  todayDuration.innerText = totalDuration.toString();
  todaySteps.innerText = totalSteps.toString();
  todayCalories.innerText = totalCalories.toString();
}

function renderWeekChart(){
  // compute last 7 days labels and totals
  const dates = [];
  const totals = [];
  for(let i=6; i>=0; i--){
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0,10);
    dates.push(key);
    const dayEntries = entries.filter(e => e.date === key);
    totals.push(sumField(dayEntries, "calories"));
  }
  drawBarChart(ctx, dates.map(d => formatShortDate(d)), totals);
}

function sumField(list, field){
  // avoid floating weirdness; all values are integers
  let total = 0;
  for(const it of list){
    const v = parseInt(it[field]||0,10);
    if(!Number.isFinite(v)) continue;
    total += v;
  }
  return total;
}

/* --- Simple canvas bar chart (no libraries) --- */
function drawBarChart(ctx, labels, values){
  // clear
  const DPR = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.floor(width * DPR);
  canvas.height = Math.floor(height * DPR);
  ctx.scale(DPR, DPR);
  ctx.clearRect(0,0,width,height);

  const padding = 28;
  const chartW = width - padding*2;
  const chartH = height - padding*2 - 20;
  const maxVal = Math.max(...values, 10);
  const barGap = 12;
  const n = values.length;
  const barW = (chartW - (n-1)*barGap) / n;

  // axes
  ctx.font = "12px Inter, Arial";
  ctx.fillStyle = "#334155";
  ctx.fillText("Calories", padding, 14);

  // draw bars
  for(let i=0;i<n;i++){
    const val = values[i];
    const x = padding + i*(barW + barGap);
    const barH = (val / maxVal) * chartH;
    const y = padding + (chartH - barH);

    // bar shadow
    ctx.fillStyle = "rgba(43,138,239,0.12)";
    roundRect(ctx, x, Math.round(y), barW, Math.round(barH), 6);
    ctx.fill();

    // label
    ctx.fillStyle = "#0f172a";
    ctx.fillText(String(val), x + 4, y - 6);
    // x-axis label
    ctx.fillStyle = "#475569";
    ctx.fillText(labels[i], x, padding + chartH + 16);
  }

  // small gridline for maxVal
  ctx.fillStyle = "#94a3b8";
  ctx.fillText(String(maxVal), width - padding - 20, padding + 6);
}

// helper to draw rounded rect path
function roundRect(ctx,x,y,w,h,r){
  const radius = Math.min(r, w/2, h/2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

/* small helpers */
function formatShortDate(iso){
  const d = new Date(iso + "T00:00:00");
  const opts = { weekday: "short" }; // e.g., Mon
  return d.toLocaleDateString(undefined, opts);
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });
}
