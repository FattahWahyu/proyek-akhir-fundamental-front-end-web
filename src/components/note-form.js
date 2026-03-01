import { addNote } from '../api/api.js';

class NoteForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form id="add-note-form" class="note-form">
        <input type="text" id="title" name="title" placeholder="Title" required />
        <textarea id="body" name="body" placeholder="Write your note..." required></textarea>
        <button type="submit">Add Note</button>
      </form>
    `;

    const form = this.querySelector('#add-note-form');
    const submitBtn = form.querySelector('button');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = this.querySelector('#title').value.trim();
      const body = this.querySelector('#body').value.trim();

      if (title && body) {
        try {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Adding...';

          await addNote({ title, body });
          alert('Note added successfully!');
          this.dispatchEvent(new CustomEvent('note-added', { bubbles: true, composed: true }));
          form.reset();
        } catch (err) {
          alert('Gagal menambahkan catatan: ' + err.message);
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Add Note';
        }
      }
    });
  }
}

customElements.define('note-form', NoteForm);
