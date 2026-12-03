
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  selectAllNotes,
  deleteNoteThunk,
} from "../features/notes/notesSlice";

function NoteDetail() {
  const dispatch = useDispatch();

  // Get notes from Redux
  const notes = useSelector(selectAllNotes);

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
        **Date:** {note.date}
      </p>

      <p className="mb-6 text-sm text-gray-700">
        **Status:** {note.isPinned ? "Pinned" : "Not Pinned"}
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
