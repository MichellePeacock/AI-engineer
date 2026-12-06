import DOMPurify from "dompurify";

// TODO 1: return the URL if it is an absolute http: or https: URL, otherwise return null.
//   Use new URL(url) inside try/catch, and check .protocol.
//   Don't use startsWith("http"): think about "  javascript:..." and "JAVASCRIPT:...".
export function safeUrl(url) {
  return url;
}

// TODO 2: sanitise the bio with DOMPurify so that only <b>, <strong>, <i> and <em> survive,
//   with no attributes at all.
//   DOMPurify.sanitize(html, { ALLOWED_TAGS: [...], ALLOWED_ATTR: [] })
export function cleanBio(html) {
  return html;
}
