# Reference version of Exercise 1. Use your own if it works.
import os

import requests
from dotenv import load_dotenv

load_dotenv()  # copies the values in .env into os.environ

API = "https://api.restcountries.com/countries/v5/names.common/{name}"


def get_country(name):
    if not name or not name.strip():
        raise ValueError("Enter a country name")
    key = os.getenv("RESTCOUNTRIES_API_KEY")
    if not key:
        raise PermissionError("No API key. Copy .env.example to .env and add your key.")
    response = requests.get(
        API.format(name=name.strip()),
        headers={"Authorization": f"Bearer {key}"},
        timeout=10,
    )
    if response.status_code == 401:
        raise PermissionError("REST Countries rejected the API key. Check .env.")
    response.raise_for_status()
    matches = response.json()["data"]["objects"]
    if not matches:
        raise LookupError(f"No country called {name}")
    country = matches[0]
    capitals = country.get("capitals") or [{"name": "none"}]
    return {
        "name": country["names"]["common"],
        "capital": capitals[0]["name"],
        "population": country["population"],
    }


def main():
    while True:
        name = input("Country (or quit): ").strip()
        if name.lower() == "quit":
            break
        try:
            c = get_country(name)
            print(f"{c['name']}: capital {c['capital']}, population {c['population']:,}")
        except (ValueError, LookupError, PermissionError) as error:
            print(error)
        except requests.RequestException:
            print("Couldn't reach the country service. Check your connection and try again.")


if __name__ == "__main__":
    main()
