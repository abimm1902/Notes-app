
import "./PinnedNotes.css";
import NoteCard from "./NoteCard";
import { useNotes } from "./context/NotesContext";
import {useNavigate} from "react-router-dom";
import {deleteNote,updateNote} from "./api";


function PinnedNotes() {
  const { state, dispatch } = useNotes();
const notes = state.notes;

const navigate = useNavigate();

const pinnedNotes = notes.filter(
  (note) => note.isPinned
);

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
    <section className="pinned-section">
      <h2>Pinned Notes</h2>

    <div className="pinned-grid">
        {pinnedNotes.length === 0 ? (
          <p>No pinned notes yet</p>
        ) : (
          pinnedNotes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.date}
              color={note.color}
              isPinned={note.isPinned}
              onPin={handlePin}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default PinnedNotes;
