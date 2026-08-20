import { createSenacChat } from "senac-chat";

const chat = createSenacChat({
    url: import.meta.env.VITE_SUPABASE_URL,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
});

export const getSavedPhone = () => localStorage.getItem("senac-phone");

//wrapper functions

export async function register(phone, displayName) {
    const profile = await chat.register({
        phone,
        displayName,
        appName: "ZapZapper",
    });
    localStorage.setItem("senac-phone", profile.phone);
    return profile;
}

export async function restoreSession() {
    const phone = getSavedPhone();
    return phone ? chat.identify(phone) : null;
}

export const listContacts = () => chat.listContacts();
export const sendMessage = (to, text) => chat.sendMessage({ to, text });
export const getHistory = (phone) => chat.getHistory({ with: phone });
export function onMessage(callback) {
    try {
        return chat.onMessage(callback);
    } catch {
        return () => {};
    }
}
export const logout = () => localStorage.removeItem("senac-phone");
