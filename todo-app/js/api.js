// api.js: talks to the API. Nothing else.

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function fetchTasks() {
  const response = await fetch(API_URL);

  // fetch does not fail on a 404 or 500, so we check the status ourselves
  if (!response.ok) {
    throw new Error("The API request failed");
  }

  return response.json();
}
