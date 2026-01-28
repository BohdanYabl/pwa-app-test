const KEY = "todo_pwa_v1";

export function loadState() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || { todos: [], opts: { vibration: true, notifications: false } };
  } catch {
    return { todos: [], opts: { vibration: true, notifications: false } };
  }
}

export function saveState(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}
