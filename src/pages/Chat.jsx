import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getHistory, onMessage, sendMessage } from "../services/chat";

export default function Chat({ profile, contacts }) {
    const { phone } = useParams();
    const contactPhone = phone ? decodeURIComponent(phone) : "";
    const contact = contacts.find((item) => item.phone === contactPhone);
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const endRef = useRef(null);
    const name = contact?.display_name || contactPhone;

    useEffect(() => {
        if (!contactPhone) return undefined;
        let active = true;
        getHistory(contactPhone)
            .then((history) => {
                if (active) setMessages(history);
            })
            .catch(() => setError("Nao foi possivel carregar as mensagens."));
        const unsubscribe = onMessage((message) => {
            if (message.from_phone === contactPhone)
                setMessages((current) => [...current, message]);
        });
        return () => {
            active = false;
            unsubscribe?.();
        };
    }, [contactPhone]);

    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    async function handleSubmit(event) {
        event.preventDefault();
        const messageText = text.trim();
        if (!messageText) return;
        setText("");
        setError("");
        try {
            const sentMessage = await sendMessage(contactPhone, messageText);
            setMessages((current) => [...current, sentMessage]);
        } catch (sendError) {
            setError(
                sendError.message || "Nao foi possivel enviar a mensagem.",
            );
            setText(messageText);
        }
    }

    return (
        <main className="chat-shell">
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
            <section className="messages" aria-live="polite">
                {messages.map((message, index) => (
                    <div
                        className={`message ${message.from_phone === profile.phone ? "from-me" : "from-them"}`}
                        key={`${message.created_at || "message"}-${index}`}
                    >
                        {message.text}
                    </div>
                ))}
                <div ref={endRef} />
            </section>
            {error && <p className="error chat-error">{error}</p>}
            <form className="message-form" onSubmit={handleSubmit}>
                <input
                    aria-label="Mensagem"
                    placeholder="Escreva uma mensagem"
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                />
                <button className="button button-primary" type="submit">
                    Enviar
                </button>
            </form>
        </main>
    );
}
