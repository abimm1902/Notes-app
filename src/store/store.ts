
import { configureStore } from "@reduxjs/toolkit";

import notesReducer from "../features/notes/notesSlice";
import filtersReducer from "../features/notes/filtersSlice";

export const store = configureStore({
  reducer: {
    notes: notesReducer,
    filters: filtersReducer,
  },
});

// Complete Redux state type
export type RootState = ReturnType<typeof store.getState>;

// Redux dispatch type
export type AppDispatch = typeof store.dispatch;
