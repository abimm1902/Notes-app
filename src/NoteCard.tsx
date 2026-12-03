
import { Link } from "react-router-dom";
import type { NoteCategory, NoteColor } from "./types/note";

interface NoteCardProps {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  date: string;
  color: NoteColor;
  isPinned: boolean;
  onPin: (id: string) => void | Promise<void>;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void | Promise<void>;
}

function NoteCard({
  id,
  title,
  content,
  category,
  date,
  color,
  isPinned,
  onPin,
  onEdit,
  onDelete,
}: NoteCardProps) {
  return (
    <div
      className="flex min-h-[180px] flex-col justify-between rounded-xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
      style={{ backgroundColor: color }}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg text-[#333]">{title}</h3>

        <span
          className="cursor-pointer"
          onClick={() => onPin(id)}
        >
          {isPinned ? "📌" : "📍"}
        </span>
      </div>

      <p className="text-sm leading-[1.6] text-[#555]">
        {content}
      </p>

      <Link to={`/note/${id}`} className="text-blue-600 underline">
        View Details
      </Link>

      <div className="w-fit rounded-full bg-white/60 px-[10px] py-[5px] text-xs">
        {category}
      </div>

      <div className="mt-[15px] flex items-center justify-between text-xs text-[#555]">
        <span>{date}</span>

        <div className="flex cursor-pointer gap-3">
          <span onClick={() => onEdit(id)}>
            ✏️
          </span>

          <span onClick={() => onDelete(id)}>
            🗑️
          </span>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;
