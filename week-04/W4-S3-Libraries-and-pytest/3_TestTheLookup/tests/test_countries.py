import pytest
import requests

import countries


class FakeResponse:
    """Just the parts of a requests.Response that countries.py uses."""

    def __init__(self, status_code, data=None):
        self.status_code = status_code
        self.ok = 200 <= status_code < 300
        self._data = data

    def json(self):
        return self._data

    def raise_for_status(self):
        if not self.ok:
            raise requests.HTTPError(f"{self.status_code}")


@pytest.fixture(autouse=True)
def fake_key(monkeypatch):
    """Every test gets a pretend key, so no test needs your real one."""
    monkeypatch.setenv("RESTCOUNTRIES_API_KEY", "test-key")


CANADA = {"data": {"objects": [
    {"names": {"common": "Canada"}, "capitals": [{"name": "Ottawa"}], "population": 41798407},
]}}
NO_MATCHES = {"data": {"objects": []}}


def test_returns_country_details(monkeypatch):
    monkeypatch.setattr(countries.requests, "get", lambda url, headers, timeout: FakeResponse(200, CANADA))
    assert countries.get_country("canada") == {
        "name": "Canada",
        "capital": "Ottawa",
        "population": 41798407,
    }


# TODO 1: no matches raises LookupError (the fake returns FakeResponse(200, NO_MATCHES))
# TODO 2: an empty name raises ValueError, and requests.get is never called
#         Hint: make the fake fail the test if it's called: pytest.fail("should not call the API")
# TODO 3: a timeout: the fake raises requests.Timeout, and get_country lets it through
# TODO 4: check timeout=10 and the Authorization header were passed:
#         record the arguments the fake receives, then assert on them
