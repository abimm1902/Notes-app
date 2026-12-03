
import { useSelector } from "react-redux";

import PinnedNotes from "../PinnedNotes";
import { selectAllNotes } from "../features/notes/notesSlice";

function PinnedNotesPage() {
  const notes = useSelector(selectAllNotes);

  return (
    <div className="min-h-[calc(100vh-100px)] w-full p-5">
      <PinnedNotes notes={notes} />
    </div>
  );
}

export default PinnedNotesPage;
