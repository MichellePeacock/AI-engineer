from InquirerPy import inquirer

LICENSES = ["MIT", "Apache-2.0", "GPL-3.0", "BSD-3-Clause", "None"]


def ask():
    """Ask the user about their project and return a dict of answers."""
    return {
        "title": inquirer.text(message="Project title:", validate=lambda s: bool(s.strip()),
                               invalid_message="A title is required").execute(),
        "license": inquirer.select(message="License:", choices=LICENSES).execute(),
        # TODO: description, installation, usage, author, contact
    }
