import {createContext, useContext,useReducer} from "react";
const NotesContext = createContext();

const initialState = {
    notes: [],
};

function notesReducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return {
        ...state,
        notes: action.payload,
      };

    case "ADD":
      return {
        ...state,
        notes: [...state.notes, action.payload],
      };

    case "UPDATE":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload.id ? action.payload : note
        ),
      };

    case "DELETE":
      return {
        ...state,
        notes: state.notes.filter(
          (note) => note.id !== action.payload
        ),
      };

    case "TOGGLE_PIN":
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload
            ? { ...note, isPinned: !note.isPinned }
            : note
        ),
      };

    default:
      return state;
  }
}

export function NotesProvider({ children }) {
  const [state, dispatch] = useReducer(
    notesReducer,
    initialState
  );

  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  return useContext(NotesContext);
}