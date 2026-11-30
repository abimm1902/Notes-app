
import { useState } from "react";
import "./Home.css";
import Sidebar from "../Sidebar";
import NotesGrid from "../NotesGrid";
import PinnedNotes from "../PinnedNotes";
import { useNotes } from "../context/NotesContext";
import { useNavigate } from "react-router-dom";
import { updateNote, deleteNote } from "../api";
import useDebounce from "../hooks/useDebounce";


function Home() {
  const { state ,dispatch} = useNotes();
  const notes = state.notes;

  const [selectedCategory, setSelectedCategory] =
    useState("All");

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
    <div className="home-page">
      <Sidebar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <main className="home-content">

        <input
          type="text"
          placeholder="Search notes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <PinnedNotes/>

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
