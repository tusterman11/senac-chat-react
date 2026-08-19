export default function MessageComposer({ text, onTextChange, onSubmit }) {
    return (
        <form className="message-form" onSubmit={onSubmit}>
            <input
                aria-label="Mensagem"
                placeholder="Escreva uma mensagem"
                value={text}
                onChange={(event) => onTextChange(event.target.value)}
            />
            <button className="button button-primary" type="submit">
                Enviar
            </button>
        </form>
    );
}
