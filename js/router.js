export function getRoute() {
  const h = location.hash || "#/list";
  return h.replace("#", "");
}

export function setActiveTab(route) {
  const map = { "/list": "tabList", "/stats": "tabStats", "/settings": "tabSettings" };
  document.querySelectorAll(".tabs a").forEach((a) => a.classList.remove("active"));
  document.getElementById(map[route] || "tabList")?.classList.add("active");
}
