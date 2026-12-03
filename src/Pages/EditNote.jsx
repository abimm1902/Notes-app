
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import NoteForm from "../NoteForm";
import { useDispatch, useSelector } from "react-redux";

import {
  selectAllNotes,
  updateNoteThunk,
} from "../features/notes/notesSlice";



function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

 
  const notes = useSelector(selectAllNotes);
  
  const note = notes.find(
  (item) => String(item.id) === String(id)
  );
  const [saving, setSaving] = useState(false);
  
  async function handleUpdateNote(noteDetails) {
    try {
      setSaving(true);

      await dispatch(
        updateNoteThunk({
          id,
          updatedData: noteDetails,
        })
      ).unwrap();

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
