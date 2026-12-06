// Simple automated checks of the kind an email gateway runs. They support, never replace, a human.

const TRUSTED = ["step8up.co.uk", "paypal.com", "microsoft.com", "github.com", "royalmail.com"];
const URGENT = /\b(urgent|immediately|within the next hour|24 hours|suspended|today|as soon as possible|act now)\b/i;

// Splits a raw email into { headers: { lowercase-name: value }, body }
function parseEmail(raw) {
  const [head, ...rest] = raw.split(/\r?\n\r?\n/);
  const headers = {};
  for (const line of head.split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) headers[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
  }
  return { headers, body: rest.join("\n\n") };
}

// The domain part of an address, from either "Name <a@b.com>" or "a@b.com"
const domainOf = (address = "") => (address.match(/@([A-Za-z0-9.-]+)/) ?? [])[1]?.toLowerCase() ?? null;

// TODO 1: parseAuthResults(value) reads an Authentication-Results header value and returns
//   { spf, dkim, dmarc }, each the word after "spf=", "dkim=" and "dmarc=", or "none" if missing.
function parseAuthResults(value = "") {
  return { spf: "none", dkim: "none", dmarc: "none" };
}

// TODO 2: the number of single-character edits (insert, delete or replace) to turn a into b.
//   Classic dynamic programming: a table of (a.length + 1) x (b.length + 1).
function editDistance(a, b) {
  return 0;
}

// TODO 3: lookalike(domain, trusted = TRUSTED) returns the trusted domain this one imitates, or null.
//   - an exact match is genuine: null
//   - first undo common tricks: replace "rn" with "m", "0" with "o", "1" with "l", and "-" with "."
//     If that turns it into a trusted domain, it's a lookalike
//   - otherwise, if it's within 2 edits of a trusted domain, it's a lookalike
function lookalike(domain, trusted = TRUSTED) {
  return null;
}

// TODO 4: checkEmail(raw) returns a list of warning flags:
//   "auth-fail"          spf, dkim or dmarc is anything other than "pass"
//   "lookalike-domain"   the From domain is a lookalike of a trusted domain
//   "reply-to-mismatch"  there's a Reply-To header and its domain differs from the From domain
//   "urgency"            the subject or body matches the URGENT pattern
//   in that order, each at most once.
function checkEmail(raw) {
  return [];
}

module.exports = { parseEmail, domainOf, parseAuthResults, editDistance, lookalike, checkEmail, TRUSTED };
