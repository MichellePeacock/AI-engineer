# Exercise 2: People and staff

20 minutes · individual or pairs

## User story

As a developer modelling an organisation, I want classes that share common behaviour, so I don't repeat myself.

## Brief

people.py defines Person, Student and Manager. Fix the bug that loses each person's height, add __str__ methods, and finish the TODOs.

Then move the classes into a module and import them from main.py.

## Acceptance criteria

- Person stores the height it's given
- Student and Manager call super().__init__ and extend introduce()
- print(person) shows a readable description using __str__
- The classes live in people.py and are imported into main.py
- main.py loops over a mixed list of people and introduces each one

## Suggested steps

1. Run people.py and find the height bug
2. Fix it, then add __str__ to each class
3. Finish the Student and Manager TODOs
4. Create main.py and import the classes
5. Run main.py, then commit

## Files

- `people.py`: the classes (fix and extend them)
- create `main.py` yourself, and import the classes from `people`
