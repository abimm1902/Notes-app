
import {
  createSlice,
  createAsyncThunk,
} from "@reduxjs/toolkit";

import {
  getNotes,
  addNote,
  updateNote,
  deleteNote,
} from "../../api";

import type { Note, NoteFormValues } from "../../types/note";
import type { RootState } from "../../store/store";

// STATE INTERFACE
interface NotesState {
  items: Note[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

// THUNK ARGUMENT TYPES
interface UpdateNoteArgs {
  id: string;
  updatedData: Partial<Note>;
}

interface TogglePinArgs {
  id: string;
  isPinned: boolean;
}

// INITIAL STATE
const initialState: NotesState = {
  items: [],
  status: "idle",
  error: null,
};

// FETCH NOTES
export const fetchNotes = createAsyncThunk<Note[]>(
  "notes/fetchNotes",
  async () => {
    return await getNotes();
  }
);

// ADD NOTE
export const addNoteThunk = createAsyncThunk<Note, NoteFormValues>(
  "notes/addNote",
  async (note) => {
    return await addNote(note);
  }
);

// UPDATE NOTE
export const updateNoteThunk = createAsyncThunk<
  Note,
  UpdateNoteArgs
>(
  "notes/updateNote",
  async ({ id, updatedData }) => {
    return await updateNote({
      id,
      changes: updatedData,
    });
  }
);

// DELETE NOTE
export const deleteNoteThunk = createAsyncThunk<string, string>(
  "notes/deleteNote",
  async (id) => {
    await deleteNote(id);
    return id;
  }
);

// TOGGLE PIN
export const togglePinThunk = createAsyncThunk<
  Note,
  TogglePinArgs
>(
  "notes/togglePin",
  async ({ id, isPinned }) => {
    return await updateNote({
      id,
      changes: { pinned: isPinned },
    });
  }
);

// CREATE SLICE
const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    clearNotesError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchNotes.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to fetch notes";
      })

      // ADD
      .addCase(addNoteThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(addNoteThunk.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(addNoteThunk.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to add note";
      })

      // UPDATE
      .addCase(updateNoteThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(updateNoteThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (note) => note.id === action.payload.id
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateNoteThunk.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to update note";
      })

      // DELETE
      .addCase(deleteNoteThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteNoteThunk.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (note) => note.id !== action.payload
        );
      })
      .addCase(deleteNoteThunk.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to delete note";
      })

      // TOGGLE PIN
      .addCase(togglePinThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(togglePinThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (note) => note.id === action.payload.id
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(togglePinThunk.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to toggle pin";
      });
  },
});

export const { clearNotesError } = notesSlice.actions;

export default notesSlice.reducer;

// SELECTORS
export const selectAllNotes = (state: RootState): Note[] =>
  state.notes.items;

export const selectPinnedNotes = (state: RootState): Note[] =>
  state.notes.items.filter((note) => note.pinned);
