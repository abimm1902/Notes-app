
import { createRoot } from 'react-dom/client';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { NotesProvider } from "./context/NotesContext";

const router = createBrowserRouter([
  {
    path: "*",
    element: (
      <NotesProvider>
        <App />
      </NotesProvider>
    ),
  },
]);


createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
