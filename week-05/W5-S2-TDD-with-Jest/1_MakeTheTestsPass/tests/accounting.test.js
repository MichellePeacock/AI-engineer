const { calculateGross, calculateNet, calculateVAT } = require("../accounting");

const MESSAGE = "Amount and VAT rate must be numbers";

describe("calculateGross", () => {
  test("adds VAT at the default rate of 20%", () => {
    expect(calculateGross(100)).toBe(120);
  });

  test("adds VAT at a custom rate", () => {
    expect(calculateGross(100, 0.05)).toBe(105);
  });

  test("rounds to pennies", () => {
    expect(calculateGross(19.99)).toBe(23.99);
  });

  test("rejects a non-number amount", () => {
    expect(() => calculateGross("100")).toThrow(MESSAGE);
  });
});

describe("calculateNet", () => {
  test("removes VAT at the default rate", () => {
    expect(calculateNet(120)).toBe(100);
  });

  test("removes VAT at a custom rate", () => {
    expect(calculateNet(105, 0.05)).toBe(100);
  });

  test("rejects a non-number rate", () => {
    expect(() => calculateNet(120, "0.2")).toThrow(MESSAGE);
  });
});

describe("calculateVAT", () => {
  test("calculates VAT at the default rate", () => {
    expect(calculateVAT(100)).toBe(20);
  });

  test("calculates VAT at a custom rate", () => {
    expect(calculateVAT(100, 0.05)).toBe(5);
  });

  test("rejects a non-number amount", () => {
    expect(() => calculateVAT("100")).toThrow(MESSAGE);
  });
});
