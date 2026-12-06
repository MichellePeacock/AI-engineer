import { useAuth } from "../auth/AuthContext.jsx";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <>
      <h1>Hello, {user?.name}</h1>
      <p>Signed in as {user?.email}</p>
      <button onClick={logout}>Log out</button>
    </>
  );
}
