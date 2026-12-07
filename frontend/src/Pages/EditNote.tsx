
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import NoteForm from "../NoteForm";

import {
  selectAllNotes,
  updateNoteThunk,
} from "../features/notes/notesSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { NoteFormValues } from "../types/note";

function EditNote() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const notes = useAppSelector(selectAllNotes);

  const note = notes.find(
    (item) => item.id === id
  );

  const [saving, setSaving] = useState<boolean>(false);

  async function handleUpdateNote(
    noteDetails: NoteFormValues
  ): Promise<boolean> {
    if (!id) return false;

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
