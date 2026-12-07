
import type { Note, NoteFormValues } from "./types/note";

const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:3001/notes" : undefined);

function getApiUrl(): string {
  if (!API_URL) {
    throw new Error("VITE_API_URL must be set to the deployed API's /notes URL.");
  }

  return API_URL;
}

// Old database structure (for reading existing records)
interface ApiNote {
  id: string;
  title: string;
  content: string;
  category: Note["category"];
  color: Note["color"];
  isPinned?: boolean;
  pinned?: boolean;
  date?: string;
  createdAt?: string;
}

// Convert old database records into our new Note structure
function normalizeNote(data: ApiNote): Note {
  return {
    id: data.id,
    title: data.title,
    content: data.content,
    category: data.category,
    color: data.color,
    pinned: data.pinned ?? data.isPinned ?? false,
    createdAt: data.createdAt ?? data.date ?? "",
  };
}

// GET - Fetch all notes
export const getNotes = async (): Promise<Note[]> => {
  const res = await fetch(getApiUrl());

  if (!res.ok) {
    throw new Error("Failed to fetch notes");
  }

  const data: ApiNote[] = await res.json();

  return data.map(normalizeNote);
};

// POST - Create a note
export const addNote = async (
  note: NoteFormValues
): Promise<Note> => {
  const newNote = {
    ...note,
    pinned: false,
    createdAt: new Date().toISOString(),
  };

  const res = await fetch(getApiUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newNote),
  });

  if (!res.ok) {
    throw new Error("Failed to create note");
  }

  const data: ApiNote = await res.json();

  return normalizeNote(data);
};

// PATCH - Update a note
export const updateNote = async ({
  id,
  changes,
}: {
  id: string;
  changes: Partial<Note>;
}): Promise<Note> => {
  const res = await fetch(`${getApiUrl()}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(changes),
  });

  if (!res.ok) {
    throw new Error("Failed to update note");
  }

  const data: ApiNote = await res.json();

  return normalizeNote(data);
};

// DELETE - Delete a note
export const deleteNote = async (id: string): Promise<boolean> => {
  const res = await fetch(`${getApiUrl()}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete note");
  }

  return true;
};
