**Project**
- **Name:** `my-context-app` — a minimal React application using Vite and the React Context API for user state management.

**Summary:** This is a small demo/learning project that shows how to organize a global application context in React, render a user list, and view a selected user's profile through simple components.

**Tech Stack:**
- **Core:** `React` + `Vite`
- **State management:** `React Context` (see `src/context/AppContext.jsx`)
- **Build / scripts:** `vite` (see the `Scripts` section)

**Quick Start**
- **Clone the repository:** `git clone <repo>`
- **Install dependencies:**

```
npm install
```

- **Run in development mode:**

```
npm run dev
```

- **Build for production:**

```
npm run build
```

- **Preview the built app:**

```
npm run preview
```

**Scripts (from `package.json`)**
- **`dev`**: Starts the local development server (`vite`).
- **`build`**: Builds the app for production (`vite build`).
- **`lint`**: Runs `eslint` across the project.
- **`preview`**: Serves the built app locally (`vite preview`).

**Project structure (key files)**
- `src/`: application source code
- `src/context/AppContext.jsx`: Context implementation and provider — where user state and update logic live.
- `src/components/UserList.jsx`: Component that renders the list of users and handles selection.
- `src/components/UserProfile.jsx`: Component that displays the selected user's profile.
- `src/App.jsx`, `src/main.jsx`: App entry and top-level component.
- `index.html`, `vite.config.js`: Build configuration and HTML template.

**How to use (short)**
- Run `npm run dev` and open the site at `http://localhost:5173` (port may vary).
- The main page shows a user list (`UserList`). Click a user to view their details in `UserProfile`.

**Where to change context logic**
- To modify how data is stored or fetched, open `src/context/AppContext.jsx`. That file contains state, handler functions, and the provider that wraps the app.

**Suggestions for improvements**
- Connect a real API to load users (use `fetch` or `axios` inside `AppContext`).
- Add loading and error states, and unit tests for the context logic.
- Add routing (`react-router`) if you want dedicated routes for user profiles.

**Linting & formatting**
- Run `npm run lint` to check the project with `eslint`.



