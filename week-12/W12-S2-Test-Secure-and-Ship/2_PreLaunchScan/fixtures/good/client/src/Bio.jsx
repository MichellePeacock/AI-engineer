import DOMPurify from "dompurify";
export default function Bio({ html }) {
  return <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />;
}
