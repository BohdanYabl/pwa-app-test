export function renderListView(root) {
  root.innerHTML = `
    <section>
      <form id="addForm" class="row">
        <input id="taskText" type="text" placeholder="Wpisz zadanie..." maxlength="80" />
        <button type="submit">Dodaj</button>
      </form>

      <div class="meta">
        <div id="counter" class="counter">0 zadań • 0 ukończone</div>
        <button id="clearDone" class="danger">Usuń ukończone</button>
      </div>

      <div id="todoList"></div>
    </section>
  `;
}

export function renderStatsView(root) {
  root.innerHTML = `
    <section>
      <h2>Statystyki</h2>
      <p id="statsText" class="small">Brak danych</p>
    </section>
  `;
}

export function renderSettingsView(root) {
  root.innerHTML = `
    <section>
      <h2>Ustawienia</h2>

      <div class="settings">
        <label class="setting-row">
          <input type="checkbox" id="optVibration" />
          <span>Wibracja</span>
        </label>

        <label class="setting-row">
          <input type="checkbox" id="optNotifications" />
          <span>Powiadomienia</span>
        </label>

        <button id="btnAskNotify">Poproś o zgodę na powiadomienia</button>
        <p class="small">PWA: instalacja, offline, localStorage</p>
      </div>
    </section>
  `;
}
