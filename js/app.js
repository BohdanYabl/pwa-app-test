console.log("APP.JS LOADED v2");

import { getRoute, setActiveTab } from "./router.js";
import { renderListView, renderStatsView, renderSettingsView } from "./ui.js";
import { initNetStatus } from "./sw-register.js";
import { loadState, saveState } from "./storage.js";

let state = loadState(); // { todos: [], opts: { vibration, notifications } }

const root = document.getElementById("view");

function uid() {
  return String(Date.now()) + "_" + Math.random().toString(16).slice(2);
}

function vibrate(ms = 30) {
  if (state.opts?.vibration && "vibrate" in navigator) navigator.vibrate(ms);
}

function notify(title, body) {
  if (!state.opts?.notifications) return;
  if (!("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  new Notification(title, { body });
}

function renderTodos() {
  const list = document.getElementById("todoList");
  const counter = document.getElementById("counter");
  if (!list || !counter) return;

  const total = state.todos.length;
  const done = state.todos.filter(t => t.done).length;
  counter.textContent = `${total} zadań • ${done} ukończone`;

  list.innerHTML = state.todos
    .slice()
    .sort((a,b) => Number(a.done) - Number(b.done)) // niewykonane najpierw
    .map(t => `
      <div class="todo-item ${t.done ? "done" : ""}" data-id="${t.id}">
        <input type="checkbox" class="toggle" ${t.done ? "checked" : ""} />
        <div class="text" style="flex:1">${escapeHtml(t.text)}</div>
        <button class="del" title="Usuń">Usuń</button>
      </div>
    `).join("");
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
}

function bindListHandlers() {
  const form = document.getElementById("addForm");
  const input = document.getElementById("taskText");
  const list = document.getElementById("todoList");
  const clearDone = document.getElementById("clearDone");

  if (form && input) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      state.todos.unshift({ id: uid(), text, done: false, createdAt: Date.now() });
      saveState(state);
      input.value = "";
      vibrate(25);
      notify("Dodano zadanie", text);
      renderTodos();
    };
  }

  if (list) {
    list.onclick = (e) => {
      const row = e.target.closest(".todo-item");
      if (!row) return;
      const id = row.dataset.id;
      const t = state.todos.find(x => x.id === id);
      if (!t) return;

      if (e.target.classList.contains("toggle")) {
        t.done = !t.done;
        saveState(state);
        vibrate(20);
        notify(t.done ? "Ukończono" : "Przywrócono", t.text);
        renderTodos();
      }

      if (e.target.classList.contains("del")) {
        state.todos = state.todos.filter(x => x.id !== id);
        saveState(state);
        vibrate(40);
        renderTodos();
      }
    };
  }

  if (clearDone) {
    clearDone.onclick = () => {
      const before = state.todos.length;
      state.todos = state.todos.filter(t => !t.done);
      if (state.todos.length !== before) {
        saveState(state);
        vibrate(35);
        renderTodos();
      }
    };
  }
}

function renderStats() {
  const el = document.getElementById("statsText");
  if (!el) return;
  const total = state.todos.length;
  const done = state.todos.filter(t => t.done).length;
  const active = total - done;
  const pct = total ? Math.round((done / total) * 100) : 0;
  el.textContent = `Wszystkie: ${total} • Aktywne: ${active} • Ukończone: ${done} • ${pct}%`;
}

function bindSettings() {
  const vib = document.getElementById("optVibration");
  const noti = document.getElementById("optNotifications");
  const btn = document.getElementById("btnAskNotify");

  if (vib) vib.checked = !!state.opts?.vibration;
  if (noti) noti.checked = !!state.opts?.notifications;

  if (vib) vib.onchange = () => {
    state.opts.vibration = vib.checked;
    saveState(state);
    vibrate(15);
  };

  if (noti) noti.onchange = () => {
    state.opts.notifications = noti.checked;
    saveState(state);
  };

  if (btn) btn.onclick = async () => {
    if (!("Notification" in window)) return alert("Brak wsparcia Notification API w tej przeglądarce.");
    const perm = await Notification.requestPermission();
    alert(`Permission: ${perm}`);
  };
}

function render() {
  const route = getRoute();
  setActiveTab(route);

  if (route === "/stats") {
    renderStatsView(root);
    renderStats();
    return;
  }

  if (route === "/settings") {
    renderSettingsView(root);
    bindSettings();
    return;
  }

  renderListView(root);
  renderTodos();
  bindListHandlers();
}

window.addEventListener("hashchange", render);
render();
initNetStatus();
