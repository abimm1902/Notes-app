
import "./Sidebar.css";
import { useNotes } from "./context/NotesContext";

function Sidebar({selectedCategory, onCategoryChange}) {
  const {state} =useNotes();
  const notes = state.notes;
  const categories = ["All", "Work", "Personal", "Ideas", "Others"];

  return (
    <div className="sidebar">
      <h3>Categories</h3>

      <ul>
        {categories.map((category) => {
          const count =
            category === "All"
              ? (notes || []).length
              :(notes || []).filter(
                  (note) => note.category === category
                ).length;

          return (
            <li
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => onCategoryChange(category)}
            >
              {category} <span>{count}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;
