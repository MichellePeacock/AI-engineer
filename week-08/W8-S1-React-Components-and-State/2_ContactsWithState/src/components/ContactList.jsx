export default function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) return <p>No contacts match.</p>;
  return (
    <ul className="contacts">
      {contacts.map((contact) => (
        <li key={contact.id}>
          <strong>{contact.name}</strong> <span>{contact.email}</span>
          {/* TODO 7: a button that calls onDelete(contact.id).
              Text "Delete", with aria-label={`Delete ${contact.name}`} so each one has a unique name */}
        </li>
      ))}
    </ul>
  );
}
