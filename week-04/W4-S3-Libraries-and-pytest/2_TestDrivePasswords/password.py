from pathlib import Path

COMMON_FILE = Path(__file__).parent / "common_passwords.txt"


def check_password(password, username=None):
    """Return a list of problems with the password. An empty list means it's acceptable.
    The rules are in the README. Write the tests first."""
    return []
