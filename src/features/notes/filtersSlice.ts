
import { createSlice ,createSelector} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { RootState } from "../../store/store";
import type { NoteCategory } from "../../types/note";
type CategoryFilter = "All" | NoteCategory;

interface FiltersState {
  selectedCategory: CategoryFilter;
  searchText: string;
}

type CategoryCounts = Record<NoteCategory, number> & {
  All: number;
};

const initialState: FiltersState = {
  selectedCategory: "All",
  searchText: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,

  reducers: {
    setSelectedCategory: (
      state,
      action: PayloadAction<CategoryFilter>
    ) => {
      state.selectedCategory = action.payload;
    },

    setSearchText: (
      state,
      action: PayloadAction<string>
    ) => {
      state.searchText = action.payload;
    },
  },
});

export const {
  setSelectedCategory,
  setSearchText,
} = filtersSlice.actions;

export default filtersSlice.reducer;

// SELECTORS
export const selectSelectedCategory = (
  state: RootState
): CategoryFilter => (state.filters as FiltersState).selectedCategory;

export const selectSearchText = (
  state: RootState
): string => (state.filters as FiltersState).searchText;

// SELECTORS

// Basic selectors
const selectNotes = (state: RootState) => state.notes.items;

const selectCategory = (state: RootState) =>
  state.filters.selectedCategory;

const selectSearch = (state: RootState) =>
  state.filters.searchText;

// SELECT ALL NOTES
export const selectFilteredNotes = createSelector(
  [selectNotes, selectCategory, selectSearch],
  (notes, category, search) => {
    const searchText = search.toLowerCase();

    return notes.filter((note) => {
      const matchesCategory =
        category === "All" || note.category === category;

      const matchesSearch =
        note.title.toLowerCase().includes(searchText) ||
        note.content.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }
);

// CATEGORY COUNTS
export const selectCategoryCounts = createSelector(
  [selectNotes],
  (notes): CategoryCounts => {
    return {
      All: notes.length,
      Work: notes.filter((note) => note.category === "Work").length,
      Personal: notes.filter((note) => note.category === "Personal").length,
      Ideas: notes.filter((note) => note.category === "Ideas").length,
      Others: notes.filter((note) => note.category === "Others").length,
    };
  }
);
