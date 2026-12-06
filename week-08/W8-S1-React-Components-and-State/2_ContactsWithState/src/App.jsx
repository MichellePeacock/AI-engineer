import { useState } from "react";
import ContactForm from "./components/ContactForm.jsx";
import ContactList from "./components/ContactList.jsx";
import { contacts as initialContacts } from "./data/contacts.js";

export default function App() {
  const [contacts, setContacts] = useState(initialContacts);

  // TODO 4: addContact(contact) adds { id: crypto.randomUUID(), ...contact } to the list.
  //         Make a new array: never push into the existing one.
  function addContact(contact) {}

  // TODO 5: deleteContact(id) removes the contact with that id (filter makes a new array)
  function deleteContact(id) {}

  // TODO 6: a search box, labelled "Search", that filters the list by name as you type.
  //         Case-insensitive, matching anywhere in the name ("jo" finds Joe and Jordan).
  //         Keep the search text in state, and work out the filtered list while rendering.
  // TODO 8: a "Sort A to Z" button that sorts the contacts by name.
  //         Copy before sorting: [...contacts].sort(...), with localeCompare.

  return (
    <main>
      <h1>Contacts</h1>
      <ContactForm onAdd={addContact} />
      <ContactList contacts={contacts} onDelete={deleteContact} />
    </main>
  );
}
