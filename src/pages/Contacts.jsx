import { Link } from "react-router-dom";

export default function Contacts({ profile, contacts, onLogout }) {
    return (
        <main className="app-shell">
            <header className="topbar">
                <div>
                    <p className="eyebrow">SEUS CONTATOS</p>
                    <h1>Oi, {profile.display_name || profile.phone}</h1>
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
                    contacts.map((contact) => {
                        const name = contact.display_name || contact.phone;
                        return (
                            <Link
                                className="contact-item"
                                key={contact.phone}
                                to={`/chat/${encodeURIComponent(contact.phone)}`}
                            >
                                <span className="contact-avatar">
                                    {name.charAt(0).toUpperCase()}
                                </span>
                                <span className="contact-info">
                                    <strong>{name}</strong>
                                    <small>{contact.phone}</small>
                                </span>
                            </Link>
                        );
                    })
                ) : (
                    <p className="empty">Nenhum contato encontrado.</p>
                )}
            </section>
        </main>
    );
}
