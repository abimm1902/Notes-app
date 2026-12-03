
import NoteCard from "./NoteCard";
import type { Note } from "./types/note";

interface PinnedNotesProps {
  notes?: Note[];
  onPin: (id: string) => void | Promise<void>;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void | Promise<void>;
}

function PinnedNotes({
  notes = [],
  onPin,
  onEdit,
  onDelete,
}: PinnedNotesProps) {
  const pinnedNotes = notes.filter(
    (note) => note.pinned
  );

  return (
    <section className="m-5">
      <h2 className="mb-5 text-[#333]">
        Pinned Notes
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {pinnedNotes.length === 0 ? (
          <p className="col-span-full">
            No pinned notes yet
          </p>
        ) : (
          pinnedNotes.map((note) => (
            <NoteCard
              key={note.id}
              id={note.id}
              title={note.title}
              content={note.content}
              category={note.category}
              date={note.createdAt}
              color={note.color}
              isPinned={note.pinned}
              onPin={onPin}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default PinnedNotes;
