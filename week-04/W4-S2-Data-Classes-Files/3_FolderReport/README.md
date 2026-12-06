# Exercise 3: Folder report

20 minutes · individual or pairs

## User story

As someone with a messy Documents folder, I want a report of what's in it, so I can see where the space is going.

## Brief

Complete report.py: walk the Documents folder (including subfolders), write every file name to results.txt, and write a summary by file type to summary.json.

Then finish safe_read so it reads a file by name only if the file is inside Documents.

## Acceptance criteria

- results.txt lists every file, including those in subfolders, and is overwritten each run
- summary.json counts files by extension, written with json.dump and indent=2
- All file handling uses pathlib and encoding="utf-8"
- safe_read("notes/todo.txt") works, and safe_read("../secret.txt") raises ValueError
- The script is guarded with if __name__ == "__main__"

## Suggested steps

1. Run report.py and read the TODOs
2. Walk the folder with rglob and collect the files
3. Write results.txt and summary.json
4. Complete safe_read and test both cases
5. Commit

## Files

- `Documents/`: sample files, including a subfolder
- `secret.txt`: sits outside Documents; `safe_read` must never return it
- `report.py`: complete the TODOs
