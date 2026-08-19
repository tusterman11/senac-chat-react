import { useState } from "react";

export default function Login({ onRegister }) {
    const [phone, setPhone] = useState("");
    const [displayName, setDisplayName] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        try {
            await onRegister(phone.trim(), displayName.trim());
        } catch (registrationError) {
            setError(
                registrationError.message ||
                    "Nao foi possivel criar seu perfil.",
            );
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-panel">
                <p className="eyebrow">SENAC CHAT</p>
                <h1>Converse com sua turma.</h1>
                <p className="muted">Insira seu telefone e nome.</p>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="phone">Telefone</label>
                    <input
                        id="phone"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        required
                    />
                    <label htmlFor="name">Nome de exibicao</label>
                    <input
                        id="name"
                        value={displayName}
                        onChange={(event) => setDisplayName(event.target.value)}
                        required
                    />
                    {error && <p className="error">{error}</p>}
                    <button className="button button-primary" type="submit">
                        Comecar a conversar
                    </button>
                </form>
            </section>
        </main>
    );
}
