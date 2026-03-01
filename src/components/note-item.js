import { deleteNote, archiveNote, unarchiveNote } from '../api/api.js';

class NoteItem extends HTMLElement {
  set note(value) {
    this._note = value;
    this.render();
  }

  render() {
    const { id, title, body, createdAt, archived } = this._note;
    this.innerHTML = `
      <article class="note-item">
        <h2>${title}</h2>
        <p>${body}</p>
        <small>${new Date(createdAt).toLocaleDateString()}</small>
        <div class="note-actions">
          <button class="archive-btn">${archived ? 'Unarchive' : 'Archive'}</button>
          <button class="delete-btn">Delete</button>
        </div>
      </article>
    `;

    const archiveBtn = this.querySelector('.archive-btn');
    archiveBtn.addEventListener('click', async () => {
      try {
        archiveBtn.disabled = true;
        archiveBtn.textContent = archived ? 'Unarchiving...' : 'Archiving...';

        if (archived) {
          await unarchiveNote(id);
        } else {
          await archiveNote(id);
        }

        this.dispatchEvent(new CustomEvent('note-changed', { bubbles: true, composed: true }));
      } catch (err) {
        alert('Gagal mengarsipkan catatan: ' + err.message);
      } finally {
        archiveBtn.disabled = false;
        archiveBtn.textContent = archived ? 'Unarchive' : 'Archive';
      }
    });

    const deleteBtn = this.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', async () => {
      const konfirmasi = confirm('Yakin ingin menghapus catatan ini?');
      if (konfirmasi) {
        try {
          deleteBtn.disabled = true;
          deleteBtn.textContent = 'Deleting...';

          await deleteNote(id);
          this.dispatchEvent(new CustomEvent('note-changed', { bubbles: true, composed: true }));
        } catch (err) {
          alert('Gagal menghapus catatan: ' + err.message);
        } finally {
          deleteBtn.disabled = false;
          deleteBtn.textContent = 'Delete';
        }
      }
    });
  }
}

customElements.define('note-item', NoteItem);
