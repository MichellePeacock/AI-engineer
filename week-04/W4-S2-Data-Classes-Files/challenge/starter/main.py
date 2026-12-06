# Usage:
#   python main.py add "Coffee" 3.20 food
#   python main.py list
#   python main.py totals
import sys

from expense_book import ExpenseBook


def main(args):
    book = ExpenseBook("expenses.json")
    book.load()
    # TODO: handle the add, list and totals commands, with clear errors


if __name__ == "__main__":
    main(sys.argv[1:])
