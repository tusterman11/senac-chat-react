import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import {
    getSavedPhone,
    listContacts,
    logout,
    register,
    restoreSession,
} from "./services/chat";
import Login from "./pages/Login";
import Contacts from "./pages/Contacts";
import Chat from "./pages/Chat";
import "./App.css";

export function App() {
    const [profile, setProfile] = useState(null);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    async function loadContacts(currentProfile = profile) {
        const profiles = await listContacts();
        setContacts(
            profiles.filter(
                (contact) => contact?.phone !== currentProfile?.phone,
            ),
        );
    }

    useEffect(() => {
        async function start() {
            if (getSavedPhone()) {
                const restoredProfile = await restoreSession();
                setProfile(restoredProfile);
                if (restoredProfile) {
                    const profiles = await listContacts();
                    setContacts(
                        profiles.filter(
                            (contact) =>
                                contact?.phone !== restoredProfile.phone,
                        ),
                    );
                }
            }
            setLoading(false);
        }

        start();
    }, []);

    async function handleRegister(phone, displayName) {
        const registeredProfile = await register(phone, displayName);
        setProfile(registeredProfile);
        await loadContacts(registeredProfile);
    }

    function handleLogout() {
        logout();
        setProfile(null);
        setContacts([]);
    }

    if (loading) return <main className="loading">Carregando...</main>;

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        profile ? (
                            <Navigate to="/contacts" replace />
                        ) : (
                            <Login onRegister={handleRegister} />
                        )
                    }
                />
                <Route
                    path="/contacts"
                    element={
                        profile ? (
                            <Contacts
                                profile={profile}
                                contacts={contacts}
                                onLogout={handleLogout}
                            />
                        ) : (
                            <Navigate to="/" replace />
                        )
                    }
                />
                <Route
                    path="/chat/:phone"
                    element={
                        profile ? (
                            <Chat profile={profile} contacts={contacts} />
                        ) : (
                            <Navigate to="/" replace />
                        )
                    }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
