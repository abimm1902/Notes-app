import { Link } from "react-router-dom";
import "./NoteCard.css";

function NoteCard({ id, title, content, category, date, color, isPinned, onPin, onEdit, onDelete }) {
  return (
    <div
      className="note-card"
      style={{ backgroundColor: color }}
    >
      <div className="note-header">
        <h3>{title}</h3>

        <span onClick={() => onPin(id)}>
          {isPinned ? "📌" : "📍"}
        </span>
      </div>

      <p className="note-content">
        {content}
      </p>

        <Link to={`/note/${id}`}>
        View Details
      </Link>
      
      <div className="note-category">
        {category}
      </div>

      <div className="note-footer">
        <span>{date}</span>

        <div className="note-actions">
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
