export default function MessageList({ messages, profilePhone, endRef }) {
    return (
        <section className="messages" aria-live="polite">
            {messages.map((message, index) => (
                <div
                    className={`message ${message.from_phone === profilePhone ? "from-me" : "from-them"}`}
                    key={`${message.created_at || "message"}-${index}`}
                >
                    {message.text}
                </div>
            ))}
            <div ref={endRef} />
        </section>
    );
}
