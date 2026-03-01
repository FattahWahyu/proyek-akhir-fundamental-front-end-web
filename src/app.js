import './styles/style.css';
import './components/app-bar.js';
import './components/note-form.js';
import './components/note-item.js';

import { getAllNotes, getArchivedNotes } from './api/api.js';

const notesContainer = document.getElementById('notes-container');
const mainContainer = document.querySelector('.main-container');

let showArchived = false;

const renderNotes = async () => {
  notesContainer.innerHTML = '<p class="loading">Loading notes...</p>';

  try {
    const notes = showArchived ? await getArchivedNotes() : await getAllNotes();

    if (!notes || notes.length === 0) {
      notesContainer.innerHTML = '<p class="empty">No notes found.</p>';
      return;
    }

    notesContainer.innerHTML = '';
    notes.forEach((note) => {
      const noteItem = document.createElement('note-item');
      noteItem.setAttribute('note-id', note.id);
      noteItem.note = note;
      notesContainer.appendChild(noteItem);
    });
  } catch (error) {
    notesContainer.innerHTML = `<p class="error">Failed to load notes. ${error.message}</p>`;
  }
};

// Filter toggle buttons
const toggleButtons = document.createElement('div');
toggleButtons.classList.add('filter-toggle');
toggleButtons.innerHTML = `
  <button id="show-active">📋 Aktif</button>
  <button id="show-archived">📦 Arsip</button>
`;
mainContainer.insertBefore(toggleButtons, notesContainer);

document.getElementById('show-active').addEventListener('click', () => {
  showArchived = false;
  renderNotes();
});
document.getElementById('show-archived').addEventListener('click', () => {
  showArchived = true;
  renderNotes();
});

// Event bindings
document.addEventListener('DOMContentLoaded', renderNotes);
document.addEventListener('note-added', renderNotes);
document.addEventListener('note-changed', renderNotes);
