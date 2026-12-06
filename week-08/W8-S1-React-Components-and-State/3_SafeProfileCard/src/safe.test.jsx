import { render, screen } from "@testing-library/react";
import { safeUrl, cleanBio } from "./safe.js";
import ProfileCard from "./components/ProfileCard.jsx";
import { profiles } from "./data/profiles.js";

describe("safeUrl", () => {
  test.each(["https://example.com/sam", "http://example.com"])("allows %s", (url) => {
    expect(safeUrl(url)).toBe(url);
  });

  test.each([
    "javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    "  javascript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "/relative/path",
    "not a url",
    "",
  ])("rejects %s", (url) => {
    expect(safeUrl(url)).toBeNull();
  });
});

describe("cleanBio", () => {
  test("keeps simple formatting", () => {
    expect(cleanBio("I like <strong>React</strong> and <em>tests</em>")).toBe("I like <strong>React</strong> and <em>tests</em>");
  });

  test("removes images with event handlers", () => {
    expect(cleanBio('Hi <img src="x" onerror="alert(1)">')).not.toMatch(/img|onerror/);
  });

  test("removes scripts and attributes", () => {
    const out = cleanBio('<b onclick="alert(1)">Hi</b><script>alert(1)</script>');
    expect(out).toBe("<b>Hi</b>");
  });
});

describe("ProfileCard", () => {
  test("a normal profile keeps its formatting and a safe link", () => {
    const { container } = render(<ProfileCard profile={profiles[0]} />);
    expect(container.querySelector(".bio strong")).not.toBeNull();
    const link = screen.getByRole("link", { name: "Website" });
    expect(link).toHaveAttribute("href", "https://example.com/sam");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  test.each([1, 2])("a hostile profile (%i) renders no image, script or link", (i) => {
    const { container } = render(<ProfileCard profile={profiles[i]} />);
    expect(container.querySelector("img, script, [onerror], [onclick]")).toBeNull();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByText("No website")).toBeInTheDocument();
  });
});
