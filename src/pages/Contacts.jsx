import ContactsHeader from "../components/ContactsHeader";
import ContactList from "../components/ContactList";

export default function Contacts({ profile, contacts, onLogout }) {
    return (
        <main className="app-shell">
            <ContactsHeader profile={profile} onLogout={onLogout} />
            <section className="content">
                <p className="muted">
                    Escolha uma pessoa para continuar a conversa.
                </p>
                <ContactList contacts={contacts} />
            </section>
        </main>
    );
}
