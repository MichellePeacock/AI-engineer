const API_URL = import.meta.env.VITE_API_URL ?? "";

export async function login(email, password) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Email or password is incorrect");
  return res.json(); // { token, user }
}
