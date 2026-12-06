# Week 4 rubric: README generator

Marked out of 100. Not a rubric checkpoint, but marked for feedback.

## Functionality: 25%

- Prompts for title, description, installation, usage, license, author and contact
- License chosen from a list with InquirerPy
- Generates valid GitHub-flavoured markdown, skipping empty optional sections

## Python structure: 20%

- `ReadmeBuilder` class in its own module, free of input and printing
- Prompts, building and saving are separated
- Clear entry point guarded with `if __name__ == "__main__"`

## Testing: 25%

- pytest tests for `ReadmeBuilder`, covering every section and the empty cases
- At least five pytest tests for the expense tracker, using `tmp_path` for file tests
- `pytest` passes on a fresh clone

## Environment and dependencies: 15%

- Virtual environment used; `.venv` excluded by `.gitignore`
- `requirements.txt` with pinned versions
- README explains setup, running the tool and running the tests

## Code quality and Git: 15%

- Descriptive names, consistent style, docstrings where useful
- Input validation with clear messages and no tracebacks for users
- Meaningful commit history
