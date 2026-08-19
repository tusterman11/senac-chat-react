import ContactItem from "./ContactItem";

export default function ContactList({ contacts }) {
    if (!contacts.length) {
        return <p className="empty">Nenhum contato encontrado.</p>;
    }

    return contacts.map((contact) => (
        <ContactItem contact={contact} key={contact.phone} />
    ));
}
