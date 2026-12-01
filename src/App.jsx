
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Header";

import Home from "./Pages/Home";
import NoteDetail from "./Pages/NoteDetail";
import NewNote from "./Pages/NewNote";
import EditNote from "./Pages/EditNote";
import PinnedNotesPage from "./Pages/PinnedNotesPage";
import NotFound from "./Pages/NotFound";

import { getNotes } from "./api";
import { useNotes } from "./context/NotesContext";

function App() {
  const { dispatch } = useNotes();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAllNotes() {
      try {
        setLoading(true);
        setError("");

        const data = await getNotes();

        dispatch({
          type: "LOAD",
          payload: data,
        });
      } catch (error) {
        console.error(error);
        setError("Unable to load notes. Check JSON Server.");
      } finally {
        setLoading(false);
      }
    }

    fetchAllNotes();
  }, [dispatch]);

  return (
    <div className="min-h-screen w-full">
      <Header />

      <div className="flex min-h-[calc(100vh-60px)] w-full flex-col items-stretch">
        <main className="min-w-0 w-full flex-1 overflow-x-hidden p-3 md:p-5">

          {error && (
            <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
              {error}
            </p>
          )}

          {loading ? (
            <p className="p-5 text-center text-gray-600">
              Loading notes...
            </p>
          ) : (
            <Routes>
              <Route path="/" element={<Home />} />

              <Route
                path="/pinned"
                element={<PinnedNotesPage />}
              />

              <Route
                path="/note/:id"
                element={<NoteDetail />}
              />

              <Route
                path="/new"
                element={<NewNote />}
              />

              <Route
                path="/edit/:id"
                element={<EditNote />}
              />

              <Route
                path="*"
                element={<NotFound />}
              />
            </Routes>
          )}

        </main>
      </div>
    </div>
  );
}

export default App;
