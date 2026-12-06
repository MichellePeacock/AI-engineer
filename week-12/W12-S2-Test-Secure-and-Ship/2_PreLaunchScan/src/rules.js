// Each rule: an id, what it means, which files it applies to, and a test for each line (or the whole file).
// These catch common mistakes from this course. They're a safety net, not a security review.
const RULES = [
  { id: "secret-anthropic-key", severity: "high", message: "Anthropic API key in code", files: /./, line: /sk-ant-[A-Za-z0-9_-]{20,}/ },
  { id: "secret-aws-key", severity: "high", message: "AWS access key in code", files: /./, line: /AKIA[0-9A-Z]{16}/ },
  { id: "secret-private-key", severity: "high", message: "Private key in code", files: /./, line: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { id: "secret-in-vite-var", severity: "high", message: "A secret-looking VITE_ variable: everything VITE_ is public", files: /\.env/, line: /^VITE_[A-Z_]*(KEY|SECRET|TOKEN|PASSWORD)[A-Z_]*=\S+/ },
  { id: "env-file-committed", severity: "high", message: ".env file in the repo", path: /(^|\/)\.env(\.local|\.production)?$/ },
  { id: "cors-any-origin", severity: "high", message: "CORS allows any origin", files: /\.(c|m)?js$/, line: /cors\(\s*\{[^}]*origin:\s*(true|["']\*["'])/ },
  { id: "sql-template-string", severity: "high", message: "SQL built with a template string: use $1 parameters", files: /\.(c|m)?js$/, line: /\.query\(\s*`[^`]*\$\{/ },
  { id: "html-unsanitised", severity: "high", message: "dangerouslySetInnerHTML without DOMPurify in the same file", files: /\.(j|t)sx?$/, file: (text) => /dangerouslySetInnerHTML/.test(text) && !/DOMPurify/.test(text) },
  { id: "token-in-localstorage", severity: "medium", message: "Auth token stored in localStorage", files: /\.(j|t)sx?$/, line: /localStorage\.setItem\(\s*["'][^"']*token/i },
  { id: "logs-headers", severity: "medium", message: "Logging request headers can leak tokens", files: /\.(c|m)?js$/, line: /console\.log\([^)]*req\.headers/ },
  { id: "skipped-test", severity: "low", message: "Skipped test", files: /\.test\.(c|m)?(j|t)sx?$/, line: /\b(test|it|describe)\.skip\(/ },
];

module.exports = { RULES };
