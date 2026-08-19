import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen";
import { useSession } from "./hooks/useSession";
import Login from "./pages/Login";
import Contacts from "./pages/Contacts";
import Chat from "./pages/Chat";
import "./App.css";

export function App() {
    const session = useSession();

    if (session.loading) return <LoadingScreen />;

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        session.profile ? (
                            <Navigate to="/contacts" replace />
                        ) : (
                            <Login onRegister={session.registerProfile} />
                        )
                    }
                />
                <Route
                    path="/contacts"
                    element={
                        session.profile ? (
                            <Contacts
                                profile={session.profile}
                                contacts={session.contacts}
                                onLogout={session.logoutProfile}
                            />
                        ) : (
                            <Navigate to="/" replace />
                        )
                    }
                />
                <Route
                    path="/chat/:phone"
                    element={
                        session.profile ? (
                            <Chat
                                profile={session.profile}
                                contacts={session.contacts}
                            />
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
