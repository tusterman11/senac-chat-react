import LoginForm from "../components/LoginForm";

export default function Login({ onRegister }) {
    return (
        <main className="auth-page">
            <section className="auth-panel">
                <p className="eyebrow">SENAC CHAT</p>
                <p className="muted">Insira seu telefone e nome.</p>
                <LoginForm onRegister={onRegister} />
            </section>
        </main>
    );
}
