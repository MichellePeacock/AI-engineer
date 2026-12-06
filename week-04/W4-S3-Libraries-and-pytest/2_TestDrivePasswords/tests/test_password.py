import pytest

from password import check_password


def test_a_good_password_has_no_problems():
    assert check_password("correct horse battery staple") == []


@pytest.mark.parametrize("password", ["", "short", "elevenchars"])
def test_rejects_passwords_under_12_characters(password):
    assert "Use at least 12 characters" in check_password(password)


def test_accepts_exactly_12_characters():
    assert check_password("abcdefghijkm") == []


def test_rejects_common_passwords_ignoring_case():
    assert "This password is too common" in check_password("Liverpool123")


# TODO: write these FIRST, watch each fail, then make it pass
# - more than 128 characters is rejected
# - a password containing the username (any case) is rejected
# - a single repeated character (e.g. 'aaaaaaaaaaaa') is rejected
# - a non-string (e.g. 12345678901234) raises TypeError: use pytest.raises
