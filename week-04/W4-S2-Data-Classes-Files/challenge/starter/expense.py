from dataclasses import dataclass


@dataclass
class Expense:
    description: str
    amount: float
    category: str = "other"

    # TODO: validate in __post_init__: description not empty, amount a positive number
