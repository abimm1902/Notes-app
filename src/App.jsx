import "./App.css"; 
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Header";


import Home from "./Pages/Home";
import NoteDetail from "./Pages/NoteDetail";
import NewNote from "./Pages/NewNote";
import EditNote from "./Pages/EditNote";
import PinnedNotesPage from "./Pages/PinnedNotesPage";
import NotFound from "./Pages/NotFound";

import {
  getNotes
} from "./api";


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
        dispatch({ type: "LOAD", payload: data });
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
    <div className="app">
      <Header />


      <div className="main-layout">
        
        <main className="main-content">
          {error && (
            <p className="error-message">{error}</p>
          )}

          {loading ? (
            <p>Loading notes...</p>
          ) : (
            <Routes>
              <Route path="/" element={<Home />} />

             <Route path="/pinned" element={<PinnedNotesPage />} />

              <Route  path="/note/:id"element={<NoteDetail />}/>

              <Route path="/new" element={<NewNote />}/>

              <Route path="/edit/:id" element={<EditNote />}/>

              <Route path="*" element={<NotFound />}/>
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
