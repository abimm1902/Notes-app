
import { useState } from "react";
import Sidebar from "../Sidebar";
import NotesGrid from "../NotesGrid";
import PinnedNotes from "../PinnedNotes";
import { useNotes } from "../context/NotesContext";
import { useNavigate } from "react-router-dom";
import { updateNote, deleteNote } from "../api";
import useDebounce from "../hooks/useDebounce";

function Home() {
  const { state, dispatch } = useNotes();
  const notes = state.notes;

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchText, setSearchText] = useState("");

  const debouncedSearchText = useDebounce(searchText, 400);

  const filteredNotes = notes.filter((note) => {
    const matchesCategory =
      selectedCategory === "All" ||
      note.category === selectedCategory;

    const matchesSearch =
      note.title
        .toLowerCase()
        .includes(debouncedSearchText.toLowerCase()) ||
      note.content
        .toLowerCase()
        .includes(debouncedSearchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const navigate = useNavigate();

  async function handlePin(id) {
    const note = notes.find(
      (item) => String(item.id) === String(id)
    );

    if (!note) return;

    try {
      const updatedNote = await updateNote(id, {
        isPinned: !note.isPinned,
      });

      dispatch({
        type: "UPDATE",
        payload: updatedNote,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to update pin");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteNote(id);

      dispatch({
        type: "DELETE",
        payload: id,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to delete note");
    }
  }

  function handleEdit(id) {
    navigate(`/edit/${id}`);
  }

  return (
    <div className="flex min-h-[calc(100vh-100px)] w-full flex-col gap-[15px] md:flex-row md:items-stretch md:gap-[25px]">
      <Sidebar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <main className="min-w-0 w-full flex-1 p-[5px] md:p-[10px]">
        <input
          type="text"
          placeholder="Search notes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="mb-5 box-border w-full max-w-[400px] rounded-lg border border-[#ddd] p-3"
        />

        <PinnedNotes />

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
