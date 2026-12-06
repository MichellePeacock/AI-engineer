import os

import requests
from dotenv import load_dotenv

load_dotenv()  # copies the values in .env into os.environ

API = "https://api.restcountries.com/countries/v5/names.common/{name}"


def get_country(name):
    """Return {'name': ..., 'capital': ..., 'population': ...} for a country.
    Raise ValueError if name is empty, LookupError if not found,
    and PermissionError if the API key is missing or rejected.
    Let requests.RequestException through for network problems."""
    # TODO 1: reject an empty or whitespace-only name with ValueError
    # TODO 2: read the key with os.getenv("RESTCOUNTRIES_API_KEY")
    #         If it's missing, raise PermissionError
    # TODO 3: requests.get(API.format(name=name),
    #                      headers={"Authorization": f"Bearer {key}"},
    #                      timeout=10)
    # TODO 4: a 401 means the key was rejected: raise PermissionError
    #         Any other non-ok status: response.raise_for_status()
    # TODO 5: the matches are in response.json()["data"]["objects"]
    #         An empty list means not found: raise LookupError
    # TODO 6: take the first match and return names['common'],
    #         the first capital's name (or 'none' if there isn't one) and population


def main():
    while True:
        name = input("Country (or quit): ").strip()
        if name.lower() == "quit":
            break
        # TODO 7: call get_country and print the result, e.g. Population: 41,798,407
        #         Handle ValueError, LookupError, PermissionError and
        #         requests.RequestException with friendly messages


if __name__ == "__main__":
    main()
