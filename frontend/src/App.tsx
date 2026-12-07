
import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Header";

import Home from "./Pages/Home";
import NoteDetail from "./Pages/NoteDetail";
import NewNote from "./Pages/NewNote";
import EditNote from "./Pages/EditNote";
import PinnedNotesPage from "./Pages/PinnedNotesPage";
import NotFound from "./Pages/NotFound";

import { fetchNotes } from "./features/notes/notesSlice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

function App() {
  const dispatch = useAppDispatch();

  const { status, error } = useAppSelector(
    (state) => state.notes
  );

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  return (
    <div className="min-h-screen w-full">
      <Header />

      <div className="flex min-h-[calc(100vh-60px)] w-full flex-col">
        <main className="min-w-0 w-full flex-1 overflow-x-hidden p-3 md:p-5">
          {status === "loading" ? (
            <p className="p-5 text-center text-gray-600">
              Loading notes...
            </p>
          ) : status === "failed" ? (
            <p className="p-5 text-center text-red-600">
              Unable to load notes. Check JSON Server.
              {error && <span> {error}</span>}
            </p>
          ) : (
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pinned" element={<PinnedNotesPage />} />
              <Route path="/note/:id" element={<NoteDetail />} />
              <Route path="/new" element={<NewNote />} />
              <Route path="/edit/:id" element={<EditNote />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
