import json
from pathlib import Path

BASE = Path(__file__).parent / "Documents"


def list_files(folder):
    """Return a sorted list of every file in folder and its subfolders,
    as paths relative to folder (e.g. 'notes/todo.txt')."""
    # TODO 1: use folder.rglob("*"), keep only files, and return relative paths as strings
    return []


def summarise(files):
    """Return a dict counting files by extension, e.g. {'.txt': 2, '.jpg': 2}."""
    # TODO 2: count by Path(name).suffix (use '(none)' for files with no extension)
    return {}


def safe_read(name):
    """Read a text file by name, but only if it is inside BASE.
    Raise ValueError for anything that resolves outside BASE."""
    # TODO 3: resolve BASE / name, check it is_relative_to BASE.resolve(), then read it
    raise NotImplementedError


if __name__ == "__main__":
    files = list_files(BASE)

    # TODO 4: write one file name per line to results.txt (overwrite each run, utf-8)

    # TODO 5: write summarise(files) to summary.json with json.dump and indent=2

    print(f"Found {len(files)} files")
    print(safe_read("notes/todo.txt"))
    try:
        safe_read("../secret.txt")
    except ValueError as error:
        print("Blocked:", error)
