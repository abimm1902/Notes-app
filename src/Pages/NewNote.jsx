
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import NoteForm from "../NoteForm";
import  { useNotes } from "../context/NotesContext";
import { addNote } from "../api";



function NewNote() {
  const navigate = useNavigate();
  
  const [saving, setSaving] = useState(false);
  const { dispatch } = useNotes();



  async function handleAddNote(noteDetails) {
    try {
      setSaving(true);

      const createdNote = await addNote(noteDetails);

     dispatch({
       type: "ADD",
       payload: createdNote,
    });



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
