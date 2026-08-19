import { useParams } from "react-router-dom";
import ChatHeader from "../components/ChatHeader";
import MessageComposer from "../components/MessageComposer";
import MessageList from "../components/MessageList";
import { useChatMessages } from "../hooks/useChatMessages";

export default function Chat({ profile, contacts }) {
    const { phone } = useParams();
    const contactPhone = phone ? decodeURIComponent(phone) : "";
    const contact = contacts.find((item) => item.phone === contactPhone);
    const name = contact?.display_name || contactPhone;
    const chat = useChatMessages(contactPhone);

    return (
        <main className="chat-shell">
            <ChatHeader name={name} phone={phone} />
            <MessageList
                messages={chat.messages}
                profilePhone={profile.phone}
                endRef={chat.endRef}
            />
            {chat.error && <p className="error chat-error">{chat.error}</p>}
            <MessageComposer
                text={chat.text}
                onTextChange={chat.setText}
                onSubmit={chat.handleSubmit}
            />
        </main>
    );
}
