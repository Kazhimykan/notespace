/* ==================================
   LOGIN
================================== */

const loginScreen =
  document.getElementById(
    "loginScreen"
  );

const mainApp =
  document.getElementById(
    "mainApp"
  );

const bottomNav =
  document.getElementById(
    "bottomNav"
  );

const pinInput =
  document.getElementById(
    "pinInput"
  );

const loginButton =
  document.getElementById(
    "loginButton"
  );

const logoutButton =
  document.getElementById(
    "logoutButton"
  );

const showPinButton =
  document.getElementById(
    "showPinButton"
  );

const loginDescription =
  document.getElementById(
    "loginDescription"
  );

const loginMessage =
  document.getElementById(
    "loginMessage"
  );


let savedPin =
  localStorage.getItem(
    "notespacePin"
  );


function updateLoginScreen() {

  if (!savedPin) {

    loginDescription.textContent =
      "Придумайте новый 4-значный PIN";

    loginButton.textContent =
      "🔐 Создать PIN";

  }

  else {

    loginDescription.textContent =
      "Введите PIN-код";

    loginButton.textContent =
      "🔐 Войти";

  }

}


function login() {

  const pin =
    pinInput.value.trim();


  if (!/^\d{4}$/.test(pin)) {

    loginMessage.textContent =
      "Введите ровно 4 цифры.";

    return;

  }


  if (!savedPin) {

    localStorage.setItem(
      "notespacePin",
      pin
    );

    savedPin = pin;

    loginMessage.textContent = "";

    openApp();

    showToast(
      "PIN-код создан"
    );

    return;

  }


  if (pin === savedPin) {

    loginMessage.textContent = "";

    openApp();

  }

  else {

    loginMessage.textContent =
      "Неверный PIN-код";

    pinInput.value = "";

  }

}


function openApp() {

  loginScreen.classList.add(
    "hidden"
  );

  mainApp.classList.remove(
    "hidden"
  );

  bottomNav.classList.remove(
    "hidden"
  );

  pinInput.value = "";

}


function logout() {

  mainApp.classList.add(
    "hidden"
  );

  bottomNav.classList.add(
    "hidden"
  );

  loginScreen.classList.remove(
    "hidden"
  );

  pinInput.value = "";

  loginMessage.textContent = "";

}


showPinButton.addEventListener(
  "click",
  function() {

    pinInput.type =
      pinInput.type === "password"
        ? "text"
        : "password";

  }
);


loginButton.addEventListener(
  "click",
  login
);


pinInput.addEventListener(
  "keydown",
  function(event) {

    if (event.key === "Enter") {
      login();
    }

  }
);


logoutButton.addEventListener(
  "click",
  logout
);


updateLoginScreen();


/* ==================================
   ЭЛЕМЕНТЫ
================================== */

const noteTitle =
  document.getElementById(
    "noteTitle"
  );

const noteText =
  document.getElementById(
    "noteText"
  );

const noteFolder =
  document.getElementById(
    "noteFolder"
  );

const noteColor =
  document.getElementById(
    "noteColor"
  );

const importantCheckbox =
  document.getElementById(
    "importantCheckbox"
  );

const pinnedCheckbox =
  document.getElementById(
    "pinnedCheckbox"
  );

const saveNoteButton =
  document.getElementById(
    "saveNoteButton"
  );

const cancelButton =
  document.getElementById(
    "cancelButton"
  );

const editorHeading =
  document.getElementById(
    "editorHeading"
  );

const characterCount =
  document.getElementById(
    "characterCount"
  );

const searchInput =
  document.getElementById(
    "searchInput"
  );

const notesList =
  document.getElementById(
    "notesList"
  );

const notesCount =
  document.getElementById(
    "notesCount"
  );

const notesHeading =
  document.getElementById(
    "notesHeading"
  );

const themeButton =
  document.getElementById(
    "themeButton"
  );

const toast =
  document.getElementById(
    "toast"
  );


/* BACKUP */

const exportButton =
  document.getElementById(
    "exportButton"
  );

const importButton =
  document.getElementById(
    "importButton"
  );

const fileInput =
  document.getElementById(
    "fileInput"
  );


/* FOLDERS */

const folderButtons =
  document.querySelectorAll(
    ".folder-card"
  );

const allFolderCount =
  document.getElementById(
    "allFolderCount"
  );

const personalFolderCount =
  document.getElementById(
    "personalFolderCount"
  );

const workFolderCount =
  document.getElementById(
    "workFolderCount"
  );

const financeFolderCount =
  document.getElementById(
    "financeFolderCount"
  );

const ideasFolderCount =
  document.getElementById(
    "ideasFolderCount"
  );


/* CHART */

const notesDonut =
  document.getElementById(
    "notesDonut"
  );

const importantPercent =
  document.getElementById(
    "importantPercent"
  );

const chartImportant =
  document.getElementById(
    "chartImportant"
  );

const chartNormal =
  document.getElementById(
    "chartNormal"
  );

const chartArchive =
  document.getElementById(
    "chartArchive"
  );

const chartTotal =
  document.getElementById(
    "chartTotal"
  );


const navButtons =
  document.querySelectorAll(
    ".nav-button"
  );


/* ==================================
   ДАННЫЕ
================================== */

let notes =
  JSON.parse(
    localStorage.getItem(
      "notespaceNotes"
    )
  ) || [];


let editingId = null;

let currentFolder = "all";

let currentPage = "all";


/* ==================================
   SAVE
================================== */

function saveNotes() {

  localStorage.setItem(
    "notespaceNotes",
    JSON.stringify(notes)
  );

}


/* ==================================
   TOAST
================================== */

let toastTimer;


function showToast(message) {

  toast.textContent = message;

  toast.classList.add(
    "show"
  );

  clearTimeout(
    toastTimer
  );

  toastTimer =
    setTimeout(
      function() {

        toast.classList.remove(
          "show"
        );

      },
      1800
    );

}


/* ==================================
   TEXT
================================== */

function escapeHTML(text) {

  const div =
    document.createElement(
      "div"
    );

  div.textContent =
    text || "";

  return div.innerHTML;

}


/* ==================================
   DATE
================================== */

function formatDate(date) {

  return new Date(date)
    .toLocaleString(
      "ru-RU",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }
    );

}


/* ==================================
   FOLDER
================================== */

function getFolderName(folder) {

  const folders = {

    personal:
      "👤 Личное",

    work:
      "💼 Работа",

    finance:
      "💰 Финансы",

    ideas:
      "💡 Идеи"

  };


  return (
    folders[folder]
    ||
    "📝 Другое"
  );

}


/* ==================================
   COUNTERS
================================== */

function updateFolderCounts() {

  const active =
    notes.filter(
      note =>
        !note.archived
    );


  allFolderCount.textContent =
    active.length;


  personalFolderCount.textContent =
    active.filter(
      note =>
        note.folder === "personal"
    ).length;


  workFolderCount.textContent =
    active.filter(
      note =>
        note.folder === "work"
    ).length;


  financeFolderCount.textContent =
    active.filter(
      note =>
        note.folder === "finance"
    ).length;


  ideasFolderCount.textContent =
    active.filter(
      note =>
        note.folder === "ideas"
    ).length;

}


/* ==================================
   CHART
================================== */

function updateChart() {

  const total =
    notes.length;


  const important =
    notes.filter(
      note =>
        note.important
        &&
        !note.archived
    ).length;


  const archived =
    notes.filter(
      note =>
        note.archived
    ).length;


  const normal =
    notes.filter(
      note =>
        !note.important
        &&
        !note.archived
    ).length;


  if (total === 0) {

    importantPercent.textContent =
      "0%";

    chartImportant.textContent =
      "0%";

    chartNormal.textContent =
      "0%";

    chartArchive.textContent =
      "0%";

    chartTotal.textContent =
      "0";

    notesDonut.style.background =
      "#253247";

    return;

  }


  const importantValue =
    Math.round(
      important / total * 100
    );


  const normalValue =
    Math.round(
      normal / total * 100
    );


  const archiveValue =
    100
    -
    importantValue
    -
    normalValue;


  importantPercent.textContent =
    importantValue + "%";

  chartImportant.textContent =
    importantValue + "%";

  chartNormal.textContent =
    normalValue + "%";

  chartArchive.textContent =
    archiveValue + "%";

  chartTotal.textContent =
    total;


  const greenEnd =
    importantValue * 3.6;


  const whiteEnd =
    greenEnd
    +
    normalValue * 3.6;


  notesDonut.style.background = `

    conic-gradient(

      #22c55e
      0deg
      ${greenEnd}deg,

      #ffffff
      ${greenEnd}deg
      ${whiteEnd}deg,

      #111111
      ${whiteEnd}deg
      360deg

    )

  `;

}


/* ==================================
   FILTER
================================== */

function getFilteredNotes() {

  const search =
    searchInput.value
      .toLowerCase()
      .trim();


  let filtered =
    notes.filter(
      function(note) {

        const searchMatch =

          note.title
            .toLowerCase()
            .includes(search)

          ||

          note.text
            .toLowerCase()
            .includes(search);


        let folderMatch = true;

        let pageMatch = true;


        if (
          currentFolder !== "all"
        ) {

          folderMatch =
            note.folder
            ===
            currentFolder;

        }


        if (
          currentPage === "all"
        ) {

          pageMatch =
            !note.archived;

        }


        if (
          currentPage === "important"
        ) {

          pageMatch =
            note.important
            &&
            !note.archived;

        }


        if (
          currentPage === "pinned"
        ) {

          pageMatch =
            note.pinned
            &&
            !note.archived;

        }


        if (
          currentPage === "archive"
        ) {

          pageMatch =
            note.archived;

        }


        return (
          searchMatch
          &&
          folderMatch
          &&
          pageMatch
        );

      }
    );


  filtered.sort(
    function(a, b) {

      if (
        a.pinned !== b.pinned
      ) {

        return (
          Number(b.pinned)
          -
          Number(a.pinned)
        );

      }


      return (
        new Date(b.date)
        -
        new Date(a.date)
      );

    }
  );


  return filtered;

}


/* ==================================
   RENDER
================================== */

function renderNotes() {

  notesList.innerHTML = "";


  updateFolderCounts();

  updateChart();


  const filtered =
    getFilteredNotes();


  notesCount.textContent =
    filtered.length;


  if (
    filtered.length === 0
  ) {

    notesList.innerHTML = `

      <div class="empty-state">

        📝 Здесь пока нет заметок

      </div>

    `;

    return;

  }


  filtered.forEach(
    function(note) {

      const card =
        document.createElement(
          "article"
        );


      card.className =
        "note-card "
        +
        note.color
        +
        (
          note.pinned
          &&
          !note.archived
            ? " pinned"
            : ""
        );


      const archiveIcon =
        note.archived
          ? "↩️"
          : "📦";


      card.innerHTML = `

        <div class="note-top">

          <h3>
            ${escapeHTML(note.title)}
          </h3>

          <div class="note-flags">

            ${
              note.pinned
              &&
              !note.archived
                ? "📌"
                : ""
            }

            ${
              note.important
                ? "⭐"
                : ""
            }

          </div>

        </div>


        <span class="folder-badge">

          ${getFolderName(note.folder)}

        </span>


        <p class="note-text">

          ${escapeHTML(note.text)}

        </p>


        <span class="note-date">

          🕐 ${formatDate(note.date)}

        </span>


        <div class="note-actions">

          <button
            onclick="togglePin(${note.id})"
          >
            📌
          </button>


          <button
            onclick="editNote(${note.id})"
          >
            ✏️
          </button>


          <button
            onclick="toggleArchive(${note.id})"
          >
            ${archiveIcon}
          </button>


          <button
            class="delete-button"
            onclick="deleteNote(${note.id})"
          >
            🗑️
          </button>

        </div>

      `;


      notesList.appendChild(
        card
      );

    });

}


/* ==================================
   SAVE NOTE
================================== */

function saveNote() {

  const title =
    noteTitle.value.trim();

  const text =
    noteText.value.trim();


  if (
    title === ""
    &&
    text === ""
  ) {

    showToast(
      "Введите текст"
    );

    return;

  }


  if (
    editingId !== null
  ) {

    const note =
      notes.find(
        item =>
          item.id === editingId
      );


    if (note) {

      note.title =
        title ||
        "Без названия";

      note.text =
        text;

      note.folder =
        noteFolder.value;

      note.color =
        noteColor.value;

      note.important =
        importantCheckbox.checked;

      note.pinned =
        pinnedCheckbox.checked;

      note.date =
        new Date()
          .toISOString();

    }


    showToast(
      "Изменения сохранены"
    );

  }

  else {

    notes.push({

      id:
        Date.now(),

      title:
        title ||
        "Без названия",

      text:
        text,

      folder:
        noteFolder.value,

      color:
        noteColor.value,

      important:
        importantCheckbox.checked,

      pinned:
        pinnedCheckbox.checked,

      archived:
        false,

      date:
        new Date()
          .toISOString()

    });


    showToast(
      "Заметка добавлена"
    );

  }


  saveNotes();

  resetEditor();

  renderNotes();

}


/* ==================================
   EDIT
================================== */

function editNote(id) {

  const note =
    notes.find(
      item =>
        item.id === id
    );


  if (!note) {
    return;
  }


  editingId = id;


  noteTitle.value =
    note.title;

  noteText.value =
    note.text;

  noteFolder.value =
    note.folder;

  noteColor.value =
    note.color;

  importantCheckbox.checked =
    note.important;

  pinnedCheckbox.checked =
    note.pinned;


  editorHeading.textContent =
    "✏️ Редактирование";


  saveNoteButton.textContent =
    "💾 Сохранить изменения";


  cancelButton.classList.remove(
    "hidden"
  );


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* ==================================
   RESET
================================== */

function resetEditor() {

  editingId = null;

  noteTitle.value = "";

  noteText.value = "";

  noteFolder.value =
    "personal";

  noteColor.value =
    "default";

  importantCheckbox.checked =
    false;

  pinnedCheckbox.checked =
    false;


  editorHeading.textContent =
    "✍️ Новая заметка";


  saveNoteButton.textContent =
    "+ Добавить заметку";


  cancelButton.classList.add(
    "hidden"
  );


  updateCharacterCount();

}


/* ==================================
   PIN
================================== */

function togglePin(id) {

  const note =
    notes.find(
      item =>
        item.id === id
    );


  if (!note) {
    return;
  }


  note.pinned =
    !note.pinned;


  saveNotes();

  renderNotes();

}


/* ==================================
   ARCHIVE
================================== */

function toggleArchive(id) {

  const note =
    notes.find(
      item =>
        item.id === id
    );


  if (!note) {
    return;
  }


  note.archived =
    !note.archived;


  saveNotes();

  renderNotes();

}


/* ==================================
   DELETE
================================== */

function deleteNote(id) {

  const answer =
    confirm(
      "Удалить заметку?"
    );


  if (!answer) {
    return;
  }


  notes =
    notes.filter(
      note =>
        note.id !== id
    );


  saveNotes();

  renderNotes();

}


/* ==================================
   CHARACTERS
================================== */

function updateCharacterCount() {

  characterCount.textContent =
    noteText.value.length
    +
    " / 5000";

}


/* ==================================
   FOLDER BUTTONS
================================== */

folderButtons.forEach(
  function(button) {

    button.addEventListener(
      "click",
      function() {

        currentFolder =
          button.dataset.folder;

        currentPage =
          "all";


        folderButtons.forEach(
          item =>
            item.classList.remove(
              "active"
            )
        );


        button.classList.add(
          "active"
        );


        notesHeading.textContent =

          currentFolder === "all"

          ? "Все заметки"

          : getFolderName(
              currentFolder
            );


        renderNotes();

      }
    );

  }
);


/* ==================================
   NAV
================================== */

navButtons.forEach(
  function(button) {

    button.addEventListener(
      "click",
      function() {

        currentPage =
          button.dataset.page;

        currentFolder =
          "all";


        navButtons.forEach(
          item =>
            item.classList.remove(
              "active"
            )
        );


        button.classList.add(
          "active"
        );


        const titles = {

          all:
            "Все заметки",

          important:
            "⭐ Важные",

          pinned:
            "📌 Закреплённые",

          archive:
            "📦 Архив"

        };


        notesHeading.textContent =
          titles[currentPage];


        renderNotes();

      }
    );

  }
);


/* ==================================
   THEME
================================== */

function loadTheme() {

  const theme =
    localStorage.getItem(
      "notespaceTheme"
    );


  if (
    theme === "light"
  ) {

    document.body.classList.add(
      "light-theme"
    );

    themeButton.textContent =
      "🌙";

  }

}


function toggleTheme() {

  document.body.classList.toggle(
    "light-theme"
  );


  const light =
    document.body.classList.contains(
      "light-theme"
    );


  localStorage.setItem(

    "notespaceTheme",

    light
      ? "light"
      : "dark"

  );


  themeButton.textContent =
    light
      ? "🌙"
      : "☀️";

}


/* ==================================
   EXPORT
================================== */

function exportNotes() {

  const backup = {

    app:
      "NoteSpace",

    date:
      new Date()
        .toISOString(),

    notes:
      notes

  };


  const blob =
    new Blob(
      [
        JSON.stringify(
          backup,
          null,
          2
        )
      ],
      {
        type:
          "application/json"
      }
    );


  const url =
    URL.createObjectURL(
      blob
    );


  const link =
    document.createElement(
      "a"
    );


  link.href = url;


  link.download =
    "NoteSpace-backup-"
    +
    new Date()
      .toISOString()
      .slice(0, 10)
    +
    ".json";


  link.click();


  URL.revokeObjectURL(
    url
  );


  showToast(
    "Файл сохранён"
  );

}


/* ==================================
   IMPORT
================================== */

function importNotes(file) {

  if (!file) {
    return;
  }


  const reader =
    new FileReader();


  reader.onload =
    function(event) {

      try {

        const data =
          JSON.parse(
            event.target.result
          );


        if (
          !data.notes
          ||
          !Array.isArray(
            data.notes
          )
        ) {

          throw new Error();

        }


        const answer =
          confirm(
            "Заменить текущие заметки данными из файла?"
          );


        if (!answer) {
          return;
        }


        notes =
          data.notes;


        saveNotes();

        renderNotes();


        showToast(
          "Заметки восстановлены"
        );

      }

      catch {

        alert(
          "Неверный файл NoteSpace"
        );

      }

    };


  reader.readAsText(
    file
  );

}


/* ==================================
   EVENTS
================================== */

saveNoteButton.addEventListener(
  "click",
  saveNote
);

cancelButton.addEventListener(
  "click",
  resetEditor
);

noteText.addEventListener(
  "input",
  updateCharacterCount
);

searchInput.addEventListener(
  "input",
  renderNotes
);

themeButton.addEventListener(
  "click",
  toggleTheme
);

exportButton.addEventListener(
  "click",
  exportNotes
);

importButton.addEventListener(
  "click",
  function() {

    fileInput.click();

  }
);

fileInput.addEventListener(
  "change",
  function() {

    importNotes(
      fileInput.files[0]
    );

  }
);


/* ==================================
   START
================================== */

saveNotes();

loadTheme();

updateCharacterCount();

renderNotes();