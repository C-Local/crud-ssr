// Every route must share one array, so it is stored on globalThis.
// This also keeps the tasks when the dev server reloads a file.
globalThis.tasksData = globalThis.tasksData || [];

export const tasksData = globalThis.tasksData;
