from pathlib import Path

from prompts import ask
from readme_builder import ReadmeBuilder


def main():
    answers = ask()
    markdown = ReadmeBuilder(answers).build()
    Path("GENERATED_README.md").write_text(markdown, encoding="utf-8")
    print("Saved GENERATED_README.md")


if __name__ == "__main__":
    main()
