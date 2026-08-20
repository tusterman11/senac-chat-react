import ContactItem from "../components/ContactItem";

export default function Contacts({ profile, contacts, onLogout }) {
    const name = profile.display_name || profile.phone;

    return (
        <main className="app-shell">
            <header className="topbar">
                <div>
                    <p className="eyebrow">SEUS CONTATOS</p>
                    <h1>Oi, {name}</h1>
                </div>
                <button className="button button-quiet" onClick={onLogout}>
                    Sair
                </button>
            </header>
            <section className="content">
                <p className="muted">
                    Escolha uma pessoa para continuar a conversa.
                </p>
                {contacts.length ? (
                    contacts.map((contact) => (
                        <ContactItem contact={contact} key={contact.phone} />
                    ))
                ) : (
                    <p className="empty">Nenhum contato encontrado.</p>
                )}
            </section>
        </main>
    );
}
