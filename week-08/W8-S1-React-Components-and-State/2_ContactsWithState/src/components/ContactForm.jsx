import { useState } from "react";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm({ onAdd }) {
  // TODO 1: make the inputs controlled: a useState for name and one for email,
  //         with value={...} and onChange={...} on each input
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    // TODO 2: validate. Trim both values first.
    //   empty name   -> errors.name  = "Name is required"
    //   bad email    -> errors.email = "Enter a valid email" (use the EMAIL pattern)
    // TODO 3: if there are errors, show them and stop. Otherwise call
    //         onAdd({ name, email }) with the trimmed values, then clear the form and the errors
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name</label>
      <input id="name" />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="email">Email</label>
      <input id="email" type="email" />
      {errors.email && <p className="error">{errors.email}</p>}

      <button type="submit">Add contact</button>
    </form>
  );
}
