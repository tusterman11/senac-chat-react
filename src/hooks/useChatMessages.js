import { useEffect, useRef, useState } from "react";
import { getHistory, onMessage, sendMessage } from "../services/chat";

export function useChatMessages(contactPhone) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const [loadedPhone, setLoadedPhone] = useState("");
    const endRef = useRef(null);

    useEffect(() => {
        if (!contactPhone) return undefined;
        let active = true;

        function addMessages(newMessages) {
            setMessages((current) => {
                const allMessages = [...current, ...newMessages];
                return allMessages.filter(
                    (message, index, messages) =>
                        messages.findIndex((item) => item.id === message.id) ===
                        index,
                );
            });
        }

        async function loadHistory() {
            try {
                const history = await getHistory(contactPhone);
                if (active) {
                    addMessages(history);
                    setLoadedPhone(contactPhone);
                    setError("");
                }
            } catch {
                if (active) {
                    setError("Nao foi possivel carregar as mensagens.");
                }
            }
        }

        loadHistory();
        const refresh = setInterval(loadHistory, 2000);

        const unsubscribe = onMessage((message) => {
            if (message.from_phone === contactPhone && active) {
                addMessages([message]);
            }
        });

        return () => {
            active = false;
            clearInterval(refresh);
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

    return {
        messages: loadedPhone === contactPhone ? messages : [],
        text,
        setText,
        error,
        endRef,
        handleSubmit,
    };
}
