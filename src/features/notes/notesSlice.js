
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  getNotes,
  addNote,
  updateNote,
  deleteNote,
} from "../../api";

// FETCH NOTES
export const fetchNotes = createAsyncThunk(
  "notes/fetchNotes",
  async () => {
    return await getNotes();
  }
);

// ADD NOTE
export const addNoteThunk = createAsyncThunk(
  "notes/addNote",
  async (note) => {
    return await addNote(note);
  }
);

// UPDATE NOTE
export const updateNoteThunk = createAsyncThunk(
  "notes/updateNote",
  async ({ id, updatedData }) => {
    return await updateNote(id, updatedData);
  }
);

// DELETE NOTE
export const deleteNoteThunk = createAsyncThunk(
  "notes/deleteNote",
  async (id) => {
    await deleteNote(id);
    return id;
  }
);

// TOGGLE PIN
export const togglePinThunk = createAsyncThunk(
  "notes/togglePin",
  async ({ id, isPinned }) => {
    return await updateNote(id, { isPinned });
  }
);

const notesSlice = createSlice({
  name: "notes",

  initialState: {
    items: [],
    status: "idle",
    error: null,
  },

  reducers: {},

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
        state.error = action.error.message;
      })

      // ADD
      .addCase(addNoteThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(addNoteThunk.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(addNoteThunk.rejected, (state, action) => {
        state.error = action.error.message;
      })

      // UPDATE
      .addCase(updateNoteThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(updateNoteThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (note) => String(note.id) === String(action.payload.id)
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateNoteThunk.rejected, (state, action) => {
        state.error = action.error.message;
      })

      // DELETE
      .addCase(deleteNoteThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteNoteThunk.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (note) => String(note.id) !== String(action.payload)
        );
      })
      .addCase(deleteNoteThunk.rejected, (state, action) => {
        state.error = action.error.message;
      })

      // TOGGLE PIN
      .addCase(togglePinThunk.pending, (state) => {
        state.error = null;
      })
      .addCase(togglePinThunk.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (note) => String(note.id) === String(action.payload.id)
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(togglePinThunk.rejected, (state, action) => {
        state.error = action.error.message;
      });
  },
});

export default notesSlice.reducer;

// SELECTORS
export const selectAllNotes = (state) => state.notes.items;

export const selectPinnedNotes = (state) =>
  state.notes.items.filter((note) => note.isPinned);
