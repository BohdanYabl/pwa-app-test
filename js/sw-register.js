export function initNetStatus() {
  const el = document.getElementById("netStatus");

  const sync = () => {
    const online = navigator.onLine;
    if (el) {
      el.textContent = online ? "Online" : "Offline";
      el.className = "net " + (online ? "ok" : "bad");
    }
  };

  window.addEventListener("online", sync);
  window.addEventListener("offline", sync);
  sync();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/service-worker.js");
  }
}
