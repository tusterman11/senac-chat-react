import { useEffect, useRef, useState } from "react";
import { getHistory, onMessage, sendMessage } from "../services/chat";

export function useChatMessages(contactPhone) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const endRef = useRef(null);

    useEffect(() => {
        if (!contactPhone) return undefined;
        let active = true;

        getHistory(contactPhone)
            .then((history) => {
                if (active) setMessages(history);
            })
            .catch(() => setError("Nao foi possivel carregar as mensagens."));

        const unsubscribe = onMessage((message) => {
            if (message.from_phone === contactPhone) {
                setMessages((current) => [...current, message]);
            }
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

    return { messages, text, setText, error, endRef, handleSubmit };
}
