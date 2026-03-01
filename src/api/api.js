const BASE_URL = 'https://notes-api.dicoding.dev/v2';

export async function getAllNotes() {
  const response = await fetch(`${BASE_URL}/notes`);
  const data = await response.json();
  if (data.status !== 'success') throw new Error(data.message);
  return data.data;
}

export async function getArchivedNotes() {
  const response = await fetch(`${BASE_URL}/notes/archived`);
  const data = await response.json();
  if (data.status !== 'success') throw new Error(data.message);
  return data.data;
}

export async function addNote({ title, body }) {
  const response = await fetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body }),
  });

  const data = await response.json();
  if (data.status !== 'success') throw new Error(data.message);
  return data.data;
}

export async function deleteNote(id) {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    method: 'DELETE',
  });

  const data = await response.json();
  if (data.status !== 'success') throw new Error(data.message);
  return true;
}

export async function archiveNote(id) {
  const response = await fetch(`${BASE_URL}/notes/${id}/archive`, {
    method: 'POST',
  });

  const data = await response.json();
  if (data.status !== 'success') throw new Error(data.message);
  return true;
}

export async function unarchiveNote(id) {
  const response = await fetch(`${BASE_URL}/notes/${id}/unarchive`, {
    method: 'POST',
  });

  const data = await response.json();
  if (data.status !== 'success') throw new Error(data.message);
  return true;
}
