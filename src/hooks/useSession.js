import { useEffect, useState } from "react";
import {
    getSavedPhone,
    listContacts,
    logout,
    register,
    restoreSession,
} from "../services/chat";

export function useSession() {
    const [profile, setProfile] = useState(null);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    async function loadContacts(currentProfile) {
        const profiles = await listContacts();
        setContacts(
            profiles.filter(
                (contact) => contact?.phone !== currentProfile?.phone,
            ),
        );
    }

    useEffect(() => {
        async function restoreSavedSession() {
            if (getSavedPhone()) {
                const restoredProfile = await restoreSession();
                setProfile(restoredProfile);
                if (restoredProfile) await loadContacts(restoredProfile);
            }
            setLoading(false);
        }

        restoreSavedSession();
    }, []);

    async function registerProfile(phone, displayName) {
        const registeredProfile = await register(phone, displayName);
        setProfile(registeredProfile);
        await loadContacts(registeredProfile);
    }

    function logoutProfile() {
        logout();
        setProfile(null);
        setContacts([]);
    }

    return {
        profile,
        contacts,
        loading,
        registerProfile,
        logoutProfile,
    };
}
