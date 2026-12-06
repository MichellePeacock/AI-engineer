import ProfileCard from "./components/ProfileCard.jsx";
import { profiles } from "./data/profiles.js";

export default function App() {
  return (
    <main>
      <h1>Community profiles</h1>
      {profiles.map((profile) => (
        <ProfileCard key={profile.id} profile={profile} />
      ))}
    </main>
  );
}
