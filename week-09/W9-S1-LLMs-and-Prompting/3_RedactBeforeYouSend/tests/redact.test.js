const { redact, luhn } = require("../src/redact");

describe("luhn", () => {
  test.each(["4111 1111 1111 1111", "5555-5555-5555-4444", "378282246310005"])("%s is valid", (n) => {
    expect(luhn(n)).toBe(true);
  });
  test.each(["4111 1111 1111 1112", "1234 5678 9012 3456"])("%s is not", (n) => {
    expect(luhn(n)).toBe(false);
  });
});

describe("redact", () => {
  test("emails", () => {
    expect(redact("Contact sam.taylor+work@example.co.uk today").text).toBe("Contact [EMAIL] today");
  });

  test("card numbers that pass Luhn, but not order numbers", () => {
    const out = redact("Card 4111 1111 1111 1111, order 1234 5678 9012 3456");
    expect(out.text).toBe("Card [CARD], order 1234 5678 9012 3456");
    expect(out.found.card).toBe(1);
  });

  test("API keys", () => {
    const out = redact("key=sk-ant-api03-AbCdEf1234567890xyz and AKIAIOSFODNN7EXAMPLE");
    expect(out.text).toBe("key=[API_KEY] and [API_KEY]");
    expect(out.found.apiKey).toBe(2);
  });

  test("National Insurance numbers", () => {
    expect(redact("NI: AB 12 34 56 C and JK123456D").text).toBe("NI: [NI_NUMBER] and [NI_NUMBER]");
  });

  test.each(["07700 900123", "+44 7700 900123", "020 7946 0018"])("phone %s", (phone) => {
    expect(redact(`Call ${phone} now`).text).toBe("Call [PHONE] now");
  });

  test("counts everything it found", () => {
    const out = redact("sam@example.com, 07700 900123, ana@example.com");
    expect(out.found).toEqual({ apiKey: 0, email: 2, card: 0, niNumber: 0, phone: 1 });
  });

  test("leaves ordinary text alone", () => {
    const text = "Meeting at 10:30 in room 4, budget 2500 pounds, version 1.2.3";
    expect(redact(text)).toEqual({ text, found: { apiKey: 0, email: 0, card: 0, niNumber: 0, phone: 0 } });
  });
});
