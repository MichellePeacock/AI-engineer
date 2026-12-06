// TODO 3: import safeUrl and cleanBio from "../safe.js" and use them below.
//   - the bio goes through cleanBio before it reaches dangerouslySetInnerHTML
//   - if safeUrl returns null, render <span>No website</span> instead of a link
//   - real links open in a new tab: target="_blank" rel="noopener noreferrer"

export default function ProfileCard({ profile }) {
  return (
    <article className="profile">
      <h3>{profile.name}</h3>
      {/* The bio allows bold and italics, so it is rendered as HTML */}
      <p className="bio" dangerouslySetInnerHTML={{ __html: profile.bio }} />
      <a href={profile.website}>Website</a>
    </article>
  );
}
