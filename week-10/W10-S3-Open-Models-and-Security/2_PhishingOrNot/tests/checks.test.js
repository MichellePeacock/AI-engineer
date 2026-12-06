const fs = require("node:fs");
const path = require("node:path");
const { parseAuthResults, editDistance, lookalike, checkEmail } = require("../src/checks");

const email = (name) => fs.readFileSync(path.join(__dirname, "..", "emails", name), "utf8");

test("parseAuthResults", () => {
  expect(parseAuthResults("mx; spf=pass smtp.mailfrom=a.com; dkim=fail header.d=a.com; dmarc=pass")).toEqual({ spf: "pass", dkim: "fail", dmarc: "pass" });
  expect(parseAuthResults("mx; spf=softfail")).toEqual({ spf: "softfail", dkim: "none", dmarc: "none" });
});

test("editDistance", () => {
  expect(editDistance("paypal", "paypal")).toBe(0);
  expect(editDistance("paypal", "paypa1")).toBe(1);
  expect(editDistance("kitten", "sitting")).toBe(3);
  expect(editDistance("", "abc")).toBe(3);
});

describe("lookalike", () => {
  test.each([
    ["paypa1.com", "paypal.com"],
    ["rnicrosoft.com", "microsoft.com"],
    ["step8up-co.uk", "step8up.co.uk"],
    ["githuh.com", "github.com"],
  ])("%s imitates %s", (domain, real) => {
    expect(lookalike(domain)).toBe(real);
  });

  test.each(["step8up.co.uk", "github.com", "example.com", "gmail.com"])("%s is not a lookalike", (domain) => {
    expect(lookalike(domain)).toBeNull();
  });
});

describe("checkEmail on the sample emails", () => {
  test.each([
    ["01-invoice.eml", []],
    ["02-password.eml", ["auth-fail", "lookalike-domain", "reply-to-mismatch", "urgency"]],
    ["03-ceo.eml", ["lookalike-domain", "reply-to-mismatch", "urgency"]],
    ["04-github.eml", []],
    ["05-microsoft.eml", ["lookalike-domain", "urgency"]],
    ["06-delivery.eml", ["auth-fail"]],
  ])("%s", (file, flags) => {
    expect(checkEmail(email(file))).toEqual(flags);
  });
});
