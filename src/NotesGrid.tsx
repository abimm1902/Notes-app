
import NoteCard from "./NoteCard";
import type { Note } from "./types/note";

interface NotesGridProps {
  notes: Note[];
  onPin: (id: string) => void | Promise<void>;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void | Promise<void>;
}

function NotesGrid({
  notes,
  onPin,
  onEdit,
  onDelete,
}: NotesGridProps) {
  return (
    <section className="m-5">

      <h2 className="mb-5 text-[#333]">
        All Notes
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">

        {notes.length === 0 ? (
          <p className="col-span-full p-[30px] text-center text-base text-[#777]">
            No notes found. Try another search or category.
          </p>
        ) : (
          notes.map((note) => (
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
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}

      </div>
    </section>
  );
}

export default NotesGrid;
