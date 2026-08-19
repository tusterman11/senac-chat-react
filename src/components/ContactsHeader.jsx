export default function ContactsHeader({ profile, onLogout }) {
    const name = profile.display_name || profile.phone;

    return (
        <header className="topbar">
            <div>
                <p className="eyebrow">SEUS CONTATOS</p>
                <h1>Oi, {name}</h1>
            </div>
            <button className="button button-quiet" onClick={onLogout}>
                Sair
            </button>
        </header>
    );
}
