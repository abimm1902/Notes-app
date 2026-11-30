
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { NotesProvider } from "./context/NotesContext";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <NotesProvider>
      <App />
    </NotesProvider>
  </BrowserRouter>
);
