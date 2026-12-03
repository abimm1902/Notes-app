
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";

import NoteForm from "../NoteForm";
import { addNoteThunk } from "../features/notes/notesSlice";

function NewNote() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [saving, setSaving] = useState(false);

  async function handleAddNote(noteDetails) {
    try {
      setSaving(true);

      await dispatch(addNoteThunk(noteDetails)).unwrap();

      navigate("/");
      return true;

    } catch (error) {
      console.error(error);
      alert("Failed to save note");
      return false;

    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="new-note-page">
      <h2>Create New Note</h2>

      <NoteForm
        onAddNote={handleAddNote}
        saving={saving}
      />
    </div>
  );
}

export default NewNote;
