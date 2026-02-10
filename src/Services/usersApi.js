const ENDPOINT_USERS_API = "https://jsonplaceholder.typicode.com/users?results=50";

export async function fetchUsersService() {
  const res = await fetch(ENDPOINT_USERS_API);
  if (!res.ok) {
    throw new Error("Error fetching Users");
  }

  return res.json();
}
