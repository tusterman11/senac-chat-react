import { useState } from "react";

export default function LoginForm({ onRegister }) {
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
    );
}
