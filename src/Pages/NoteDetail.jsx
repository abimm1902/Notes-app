import {useState} from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { deleteNote } from "../api";
import { useNotes } from "../context/NotesContext";


function NoteDetail() {

  const { state, dispatch } = useNotes();
  const notes = state.notes;

  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find(
  (item) => String(item.id) === String(id)
);
  const [deleting, setDeleting] = useState(false);

 

  async function handleDelete() {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    try {
      setDeleting(true);

      await deleteNote(id);

      dispatch({
        type: "DELETE",
        payload: id,
       });

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Failed to delete note");
    } finally {
      setDeleting(false);
    }
  }


  if (!note) {
    return (
      <div>
        <h2>Note not found</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div
      className="note-detail"
      style={{ backgroundColor: note.color }}
    >
      <h2>{note.title}</h2>

      <p>{note.content}</p>

      <p>Category: {note.category}</p>

      <p>Date: {note.date}</p>

      <p>
        Status: {note.isPinned ? "Pinned" : "Not Pinned"}
      </p>

      <button onClick={() => navigate(`/edit/${id}`)}>
        Edit Note
      </button>

      <button
        onClick={handleDelete}
        disabled={deleting}
      >
        {deleting ? "Deleting..." : "Delete Note"}
      </button>

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default NoteDetail;
