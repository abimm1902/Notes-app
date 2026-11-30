
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NoteForm from "../NoteForm";
import { useNotes } from "../context/NotesContext";
import { updateNote } from "../api";



function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const {state, dispatch} = useNotes();
  const notes = state.notes;
  
  const note = notes.find(
  (item) => String(item.id) === String(id)
  );
  const [saving, setSaving] = useState(false);
  
  // Update existing note
  async function handleUpdateNote(noteDetails) {
    try {
      setSaving(true);

      const updatedNote = await updateNote(id, noteDetails);

      dispatch({
         type: "UPDATE",
         payload: updatedNote,
      });

      navigate(`/note/${id}`);
      return true;

    } catch (error) {
      console.error(error);
      alert("Failed to update note");
      return false;
    } finally {
      setSaving(false);
    }
  }
  if (!note) {
  return <p>Note not found</p>;
}

  return (
    <div className="edit-note-page">
      <h2>Edit Note</h2>

      <NoteForm
        editingNote={note}
        onUpdateNote={handleUpdateNote}
        saving={saving}
        onCancelEdit={() => navigate(`/note/${id}`)}
      />
    </div>
  );
}

export default EditNote;
