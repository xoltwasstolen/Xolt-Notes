
const titleInput = document.getElementById("note-title");
const contentInput = document.getElementById("note-content");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const searchInput = document.getElementById("search");
const notesList = document.getElementById("notes-list");
const emptyMessage = document.getElementById("empty-message");
const editorHeading = document.getElementById("editor-heading");

let notes = JSON.parse(localStorage.getItem("myNotes")) || [];
let editingId = null;

function saveToStorage() {
  localStorage.setItem("myNotes", JSON.stringify(notes));
}

function resetEditor() {
  titleInput.value = "";
  contentInput.value = "";
  editingId = null;
  editorHeading.textContent = "Create a note";
  saveBtn.textContent = "Save Note";
  cancelBtn.hidden = true;
}

function renderNotes() {
  notesList.replaceChildren();

  const query = searchInput.value.toLowerCase().trim();

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(query) ||
    note.content.toLowerCase().includes(query)
  );

  emptyMessage.hidden = filteredNotes.length !== 0;
  emptyMessage.textContent = notes.length === 0
    ? "No notes yet. Create your first note!"
    : "No matching notes found.";

  filteredNotes.forEach(note => {
    const card = document.createElement("article");
    card.className = "note-card";

    const heading = document.createElement("h3");
    heading.textContent = note.title;

    const content = document.createElement("p");
    content.textContent = note.content;

    const date = document.createElement("div");
    date.className = "note-date";
    date.textContent = note.date;

    const actions = document.createElement("div");
    actions.className = "note-actions";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    editButton.addEventListener("click", () => {
      editingId = note.id;
      titleInput.value = note.title;
      contentInput.value = note.content;
      editorHeading.textContent = "Edit note";
      saveBtn.textContent = "Update Note";
      cancelBtn.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
      if (confirm("Delete this note?")) {
        notes = notes.filter(n => n.id !== note.id);
        saveToStorage();

        if (editingId === note.id) {
          resetEditor();
        }

        renderNotes();
      }
    });

    actions.append(editButton, deleteButton);
    card.append(heading, content, date, actions);
    notesList.appendChild(card);
  });
}

saveBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    alert("Please enter a title and note.");
    return;
  }

  if (editingId !== null) {
    const note = notes.find(n => n.id === editingId);

    if (note) {
      note.title = title;
      note.content = content;
      note.date = new Date().toLocaleString();
    }
  } else {
    notes.unshift({
      id: Date.now().toString() +
          Math.random().toString(16).slice(2),
      title,
      content,
      date: new Date().toLocaleString()
    });
  }

  saveToStorage();
  resetEditor();
  renderNotes();
});

cancelBtn.addEventListener("click", resetEditor);

searchInput.addEventListener("input", renderNotes);

renderNotes();
