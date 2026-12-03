
const API_URL = "http://localhost:3001/notes";

// GET - Fetch all notes
export const getNotes = async () => {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("Failed to fetch notes");
  }

  return await res.json();
};

// POST - Create a note
export const addNote = async (note) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(note),
  });

  if (!res.ok) {
    throw new Error("Failed to create note");
  }

  return await res.json();
};

// PATCH - Update a note
export const updateNote = async (id, updates) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (!res.ok) {
    throw new Error("Failed to update note");
  }

  return await res.json();
};

// DELETE - Delete a note
export const deleteNote = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete note");
  }

  return true;
};
