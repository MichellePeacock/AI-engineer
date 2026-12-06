import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL ?? "";

export default function App() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let ignore = false;
    fetch(`${API_URL}/api/health`)
      .then((res) => (res.ok ? "up" : "down"))
      .catch(() => "down")
      .then((s) => { if (!ignore) setStatus(s); });
    return () => { ignore = true; };
  }, []);

  return (
    <main>
      <h1>Our project</h1>
      <p role="status">API: {status}</p>
    </main>
  );
}
