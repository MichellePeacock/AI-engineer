class Person:
    def __init__(self, name, age, height=0):
        self.name = name
        self.age = age
        self.height = 0          # bug: what happens to the height you pass in?

    def introduce(self):
        return f"Hi, my name is {self.name} and I am {self.age} years old."

    # TODO: add __str__ so print(person) shows something like: Person: Alice (25)


class Student(Person):
    def __init__(self, name, age, student_id):
        # TODO: call the parent's __init__ with super(), then store student_id
        pass

    def introduce(self):
        # TODO: start with the parent's introduce() and add the student ID
        pass


class Manager(Person):
    def __init__(self, name, age, department):
        # TODO: call super().__init__, then store department
        pass

    def introduce(self):
        # TODO: start with the parent's introduce() and add the department
        pass


if __name__ == "__main__":
    alice = Person("Alice", 25, height=170)
    print(alice.introduce(), "Height:", alice.height)   # should be 170
