
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import {
  selectAllNotes,
  deleteNoteThunk,
} from "../features/notes/notesSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";

function NoteDetail() {
  const dispatch = useAppDispatch();

  // Get notes from Redux
  const notes = useAppSelector(selectAllNotes);

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const note = notes.find(
    (item) => item.id === id
  );

  const [deleting, setDeleting] = useState<boolean>(false);

  async function handleDelete(): Promise<void> {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete || !id) return;

    try {
      setDeleting(true);

      await dispatch(deleteNoteThunk(id)).unwrap();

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
      <div className="m-5 rounded-xl bg-white p-6 shadow-md">
        <h2 className="mb-4 text-2xl font-bold text-gray-800">
          Note not found
        </h2>

        <Link to="/" className="text-blue-600 underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div
      className="m-5 rounded-xl p-6 shadow-[0_2px_10px_rgba(0,0,0,0.1)] md:m-8 md:p-8"
      style={{ backgroundColor: note.color }}
    >
      <h2 className="mb-5 break-words text-2xl font-bold text-gray-800">
        {note.title}
      </h2>

      <p className="mb-5 whitespace-pre-wrap break-words text-base leading-7 text-gray-700">
        {note.content}
      </p>

      <p className="mb-3 text-sm text-gray-700">
        **Category:** {note.category}
      </p>

      <p className="mb-3 text-sm text-gray-700">
        **Date:** {note.createdAt}
      </p>

      <p className="mb-6 text-sm text-gray-700">
        **Status:** {note.pinned ? "Pinned" : "Not Pinned"}
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => navigate(`/edit/${id}`)}
          className="rounded-lg bg-blue-600 px-5 py-2.5 text-white hover:bg-blue-700"
        >
          Edit Note
        </button>

        <button
          onClick={handleDelete}
          disabled={deleting}
          className="rounded-lg bg-red-600 px-5 py-2.5 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {deleting ? "Deleting..." : "Delete Note"}
        </button>

        <button
          onClick={() => navigate("/")}
          className="rounded-lg bg-gray-600 px-5 py-2.5 text-white hover:bg-gray-700"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default NoteDetail;
