from readme_builder import ReadmeBuilder


def test_title_is_a_level_one_heading():
    markdown = ReadmeBuilder({"title": "My App"}).build()
    assert markdown.startswith("# My App")


# TODO: tests for every section, the license badge, and skipping empty optional sections
