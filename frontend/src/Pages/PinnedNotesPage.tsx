
import { useNavigate } from "react-router-dom";

import PinnedNotes from "../PinnedNotes";

import {
  selectAllNotes,
  togglePinThunk,
  deleteNoteThunk,
} from "../features/notes/notesSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";

function PinnedNotesPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const notes = useAppSelector(selectAllNotes);

  // Pin / Unpin
  async function handlePin(id: string): Promise<void> {
    const note = notes.find(
      (item) => item.id === id
    );

    if (!note) return;

    try {
      await dispatch(
        togglePinThunk({
          id,
          isPinned: !note.pinned,
        })
      ).unwrap();
    } catch (error) {
      console.error(error);
      alert("Failed to update pin");
    }
  }

  // Edit
  function handleEdit(id: string): void {
    navigate(`/edit/${id}`);
  }

  // Delete
  async function handleDelete(id: string): Promise<void> {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      await dispatch(deleteNoteThunk(id)).unwrap();
    } catch (error) {
      console.error(error);
      alert("Failed to delete note");
    }
  }

  return (
    <div className="min-h-[calc(100vh-100px)] w-full p-5">
      <PinnedNotes
        notes={notes}
        onPin={handlePin}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default PinnedNotesPage;
