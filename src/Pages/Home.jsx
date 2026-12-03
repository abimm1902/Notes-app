
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import Sidebar from "../Sidebar";
import NotesGrid from "../NotesGrid";
import PinnedNotes from "../PinnedNotes";

import useDebounce from "../hooks/useDebounce";
import {
  fetchNotes,
  selectAllNotes,
  selectPinnedNotes,
  togglePinThunk,
  deleteNoteThunk,
} from "../features/notes/notesSlice";

import {
  setSelectedCategory,
  setSearchText,
  selectSelectedCategory,
  selectFilteredNotes,
} from "../features/notes/filtersSlice";

function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Read notes from Redux
  const notes = useSelector(selectAllNotes);

  // Read filters from Redux
  const selectedCategory = useSelector(selectSelectedCategory);
  const filteredNotes = useSelector(selectFilteredNotes);

  // Local input state
  const [searchInput, setSearchInput] = useState("");

  // Debounce search input
  const debouncedSearchText = useDebounce(searchInput, 400);

  // Update Redux search text after debounce
  useEffect(() => {
    dispatch(setSearchText(debouncedSearchText));
  }, [debouncedSearchText, dispatch]);


  // Pin / Unpin
  async function handlePin(id) {
    const note = notes.find(
      (item) => String(item.id) === String(id)
    );

    if (!note) return;

    try {
      await dispatch(
        togglePinThunk({
          id,
          isPinned: !note.isPinned,
        })
      ).unwrap();
    } catch (error) {
      console.error(error);
      alert("Failed to update pin");
    }
  }

  // Delete
  async function handleDelete(id) {
    try {
      await dispatch(deleteNoteThunk(id)).unwrap();
    } catch (error) {
      console.error(error);
      alert("Failed to delete note");
    }
  }

  // Edit
  function handleEdit(id) {
    navigate(`/edit/${id}`);
  }

  return (
    <div className="flex min-h-[calc(100vh-100px)] w-full flex-col gap-[15px] md:flex-row md:items-stretch md:gap-[25px]">

      <Sidebar />

      <main className="min-w-0 w-full flex-1 p-[5px] md:p-[10px]">

        <input
          type="text"
          placeholder="Search notes..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="mb-5 box-border w-full max-w-[400px] rounded-lg border border-[#ddd] p-3"
        />

        <PinnedNotes
          notes={notes.filter((note) => note.isPinned)}
          onPin={handlePin}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <NotesGrid
          notes={filteredNotes}
          onPin={handlePin}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

      </main>
    </div>
  );
}

export default Home;
