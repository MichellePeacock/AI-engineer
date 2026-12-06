class ReadmeBuilder:
    """Turns a dict of answers into GitHub-flavoured markdown.
    No prompts or printing in here, so it's easy to test."""

    def __init__(self, answers):
        self.answers = answers

    def build(self):
        """Return the README as a string.
        Skip any optional section the user left empty."""
        sections = [f"# {self.answers['title']}"]
        # TODO: description, a table of contents, installation, usage,
        #       license (with a badge), author and contact
        return "\n\n".join(sections) + "\n"
