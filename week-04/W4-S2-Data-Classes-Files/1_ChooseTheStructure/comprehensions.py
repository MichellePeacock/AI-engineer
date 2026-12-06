orders = [
    {"customer": "Alice", "type": "latte", "price": 3.20},
    {"customer": "Bob", "type": "tea", "price": 2.10},
    {"customer": "Cara", "type": "mocha", "price": 3.80},
    {"customer": "Dev", "type": "latte", "price": 3.20},
]

# TODO 1: a list of every customer's name, in one line
names = []

# TODO 2: a list of orders costing more than £3, in one line
expensive = []

# TODO 3: a set of the drink types (no duplicates), in one line
types = set()

# TODO 4: a dict mapping each customer to their price, in one line
price_by_customer = {}

print(names, expensive, types, price_by_customer, sep="\n")


# TODO 5: this function has a bug. Call it twice and see what happens. Fix it.
def add_order(order, basket=[]):
    basket.append(order)
    return basket


print(add_order("tea"))
print(add_order("coffee"))   # should print ['coffee']
