# Project Phase: Backend Implementation

## Goal
Implement a local backend server to handle form submissions from the Yiliu Technology landing page and store the data in a local JSON file or SQLite database.

## Mandatory Instructions for Gemini CLI
1. **Understand Project Context**: Start by reading the entire directory structure to understand the existing frontend project.
2. **Backend Only**: Implement a local backend server (e.g., using Node.js/Express or Python/FastAPI). 
3. **Local Storage**: Store form data exclusively in a local `submissions.json` file or a local `database.sqlite`. **Do not use external databases.**
4. **Minimal Frontend Edits**: 
   - Modify `yiliu-tech-landing.html` **ONLY** to add `onSubmit` handlers, form state, and `fetch()` calls to connect to your new API.
   - Do **NOT** change any markup, styles, layout, or CSS class names.
   - Preserve all existing visuals and brand assets.
5. **Localhost Execution**: Ensure the landing page and backend can run on `localhost` so the user can test form submissions via a browser.

## Success Criteria
- The server starts successfully on a local port.
- Submitting the form on `yiliu-tech-landing.html` successfully sends data to the backend.
- Data is persisted in the local file/database.
- The UI remains identical to the current design.
