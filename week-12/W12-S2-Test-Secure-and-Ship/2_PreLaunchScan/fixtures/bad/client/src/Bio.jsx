export default function Bio({ html }) {
  localStorage.setItem("authToken", "abc");
  return <p dangerouslySetInnerHTML={{ __html: html }} />;
}
