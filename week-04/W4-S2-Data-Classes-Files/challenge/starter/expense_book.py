import json
from dataclasses import asdict
from pathlib import Path

from expense import Expense


class ExpenseBook:
    """Holds expenses and saves them to a JSON file. No input() or print() in here."""

    def __init__(self, path):
        self.path = Path(path)
        self.expenses = []

    def add(self, expense):
        pass

    def total(self):
        pass

    def totals_by_category(self):
        pass

    def save(self):
        pass

    def load(self):
        pass
