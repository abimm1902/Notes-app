# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.




# Notes App

A simple and responsive Notes Management Application built using React and TypeScript. Users can create, view, edit, delete, search, filter, and pin their notes.

## Features

- Create new notes
- View note details
- Edit existing notes
- Delete notes
- Pin and unpin notes
- Search notes with debouncing
- Filter notes by category
- Choose different note colors
- Form validation
- Unsaved changes warning
- Responsive user interface
- Redux Toolkit for state management
- React Router for navigation

## Technologies Used

- React
- TypeScript
- Redux Toolkit
- React Router
- Tailwind CSS
- HTML
- CSS
- JavaScript
- JSON Server (Backend API)
- Vite

## Project Structure

```text
src/
├── features/
│   └── notes/
│       ├── filtersSlice.ts
│       └── notesSlice.ts
├── hooks/
│   └── useDebounce.ts
├── Pages/
│   ├── Home.tsx
│   ├── NewNote.tsx
│   ├── EditNote.tsx
│   ├── NoteDetail.tsx
│   ├── PinnedNotesPage.tsx
│   └── NotFound.tsx
├── store/
│   ├── hooks.ts
│   └── store.ts
├── types/
│   └── note.ts
├── api.ts
├── App.tsx
└── main.tsx
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd NotesApp
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:3001/notes
```

### 5. Start the JSON Server

```bash
npx json-server@0.17.4 --watch db.json --port 3001
```

### 6. Start the React application

Open another terminal and run:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Build for Production

```bash
npm run build
```

The production build will be generated in the `dist` folder.

## Deploying

This app is a frontend only; notes are served by JSON Server. Deploy the API
first, then set `VITE_API_URL` for the frontend to the API's `/notes` URL.

### Deploy the API on Render

1. Create a **Web Service** in Render and connect this repository.
2. Set the root directory to the repository root, the build command to
   `npm install`, and the start command to:

   ```bash
   npx --yes json-server@0.17.4 --watch db.json --host 0.0.0.0 --port $PORT
   ```

3. After it deploys, check that `https://YOUR-API.onrender.com/notes` returns
   JSON.

JSON Server is suitable for a demo, not production: it has no authentication,
and changes to `db.json` may be lost when the service restarts or redeploys.
Use a persistent database and a secured API for real user data.

### Deploy the frontend on Vercel

1. Import the same repository in Vercel. Vercel should detect Vite; use
   `npm run build` as the build command and `dist` as the output directory.
2. Add the environment variable `VITE_API_URL` with the full API endpoint,
   for example `https://YOUR-API.onrender.com/notes`.
3. Deploy (or redeploy after setting the variable).

### Deploy the frontend on Render instead

Create a **Static Site** in Render using this repository, with build command
`npm install && npm run build` and publish directory `dist`. Add
`VITE_API_URL` as an environment variable, then add a rewrite rule from `/*`
to `/index.html` so direct visits to app routes work. The JSON Server API still
needs to be deployed separately.

## Learning Progress

- **Phase 1:** React fundamentals and component creation
- **Phase 2:** Component structure and props
- **Phase 3:** State management and event handling
- **Phase 4:** Context API and custom hooks
- **Phase 5:** Form validation and Tailwind CSS
- **Phase 6:** Advanced React features
- **Phase 7:** Redux Toolkit and state management
- **Phase 8:** TypeScript conversion
- **Phase 9:** Code cleanup, environment configuration, documentation, and deployment

## Screenshots

### Desktop View

![Notes App Desktop View](./screenshots/Desktop_view.png)

### Mobile View

![Notes App Mobile View](./screenshots/Mobile_view.png)




## Live Demo

Coming soon.

## Author

Developed as a React learning project.