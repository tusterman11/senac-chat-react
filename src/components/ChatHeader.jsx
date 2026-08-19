import { Link } from "react-router-dom";

export default function ChatHeader({ name, phone }) {
    return (
        <header className="chat-header">
            <Link className="back-link" to="/contacts">
                Voltar
            </Link>
            <span className="contact-avatar small-avatar">
                {name.charAt(0).toUpperCase()}
            </span>
            <div>
                <strong>{name}</strong>
                <small>{phone}</small>
            </div>
        </header>
    );
}
