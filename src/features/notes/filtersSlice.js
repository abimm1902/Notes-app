
import { createSlice } from "@reduxjs/toolkit";

const filtersSlice = createSlice({
  name: "filters",

  initialState: {
    selectedCategory: "All",
    searchText: "",
  },

  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    setSearchText: (state, action) => {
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
export const selectSelectedCategory = (state) =>
  state.filters.selectedCategory;

export const selectSearchText = (state) =>
  state.filters.searchText;

export const selectFilteredNotes = (state) => {
  const notes = state.notes.items;
  const category = state.filters.selectedCategory;
  const search = state.filters.searchText.toLowerCase();

  return notes.filter((note) => {
    const matchesCategory =
      category === "All" || note.category === category;

    const matchesSearch =
      note.title.toLowerCase().includes(search) ||
      note.content.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });
};

export const selectCategoryCounts = (state) => {
  const notes = state.notes.items;

  return {
    All: notes.length,
    Work: notes.filter((note) => note.category === "Work").length,
    Personal: notes.filter((note) => note.category === "Personal").length,
    Ideas: notes.filter((note) => note.category === "Ideas").length,
    Others: notes.filter((note) => note.category === "Others").length,
  };
};
