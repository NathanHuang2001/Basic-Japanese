// Address of the backend as the browser sees it.
// The default is the local Django server. A deployment behind a reverse proxy builds the app with
// NEXT_PUBLIC_API_BASE="" so that every request goes to the same address as the page itself.
export const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";
