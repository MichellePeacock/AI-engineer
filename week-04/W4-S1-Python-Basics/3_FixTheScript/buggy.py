# This script has five bugs. Fix them one at a time,
# and explain each one in a comment above your fix.


def greet(name):
    print("Hello" + name)


def count_to(n):
    i = 0
    while i < n:
        print(i)


def average(numbers):
    total = sum(numbers)
    return total / len(numbers)


def calculator():
    expression = input("Enter an amount to add 20% VAT to: ")
    amount = eval(expression)
    print("With VAT:", round(amount * 1.2, 2)


# --- Main ---
greet(Alice)
count_to(5)
print("Average:", average([]))
calculator()
