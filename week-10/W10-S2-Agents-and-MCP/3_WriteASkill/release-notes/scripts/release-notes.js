// Turns `git log --oneline` output into grouped release notes.
//
//   node release-notes/scripts/release-notes.js < log.txt
//
// Conventional commit prefixes decide the group:
//   feat: ... or feat(scope): ...  -> "## Features"
//   fix: ...                       -> "## Fixes"
//   docs: ...                      -> "## Documentation"
//   anything else                  -> "## Other"
// Each line becomes "- <message without the hash or prefix>"; "Other" lines keep their whole message.
// Lines whose message starts with "Merge" are skipped.
// Groups appear in that order, and empty groups are left out. Blank lines between groups.
//
// TODO: write releaseNotes(logText) and return the markdown string.
function releaseNotes(logText) {
  return "";
}

if (require.main === module) {
  let input = "";
  process.stdin.on("data", (d) => (input += d)).on("end", () => console.log(releaseNotes(input)));
}

module.exports = { releaseNotes };
