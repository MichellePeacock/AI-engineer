# Lists: ordered, changeable, allow duplicates
fruits = ["apple", "banana", "cherry", "banana"]
fruits.append("damson")
print("List:", fruits, "length", len(fruits))

# Tuples: ordered, fixed, allow duplicates
coordinates = (51.5072, -0.1276)
lat, lon = coordinates          # unpacking
print("Tuple:", coordinates, "lat", lat)

# Sets: unique items, no order, fast membership checks
unique_numbers = {1, 2, 3, 2, 1}
print("Set:", unique_numbers, "contains 2?", 2 in unique_numbers)

# Dictionaries: key and value pairs, fast lookups by key
person = {"name": "Alice", "age": 25, "city": "Leeds"}
person["age"] += 1
print("Dict:", person, "email:", person.get("email", "none"))

print("Done")   # put a breakpoint here and inspect every variable
