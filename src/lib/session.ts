import {cookies} from "next/headers";

export type SessionType = {
    userId: string;
    createdAt: Date;
}

declare global {
    var sessions: Map<string, SessionType>;
}

if (!global.sessions) {
    global.sessions = new Map();  // this should be stored in a database in production (preferably Redis)
}

const sessions = global.sessions;

const generateRandomHexString = (size: number): string => {
    return Array.from({length: size}, () =>
        Math.floor(Math.random()*16).toString(16)
    ).join('');
}

export async function createSession(userId: string): Promise<string> {
    try {
        const sessionID = generateRandomHexString(16);
        sessions.set(sessionID, { userId, createdAt: new Date() });

        const cookieStore = await cookies();
        cookieStore.set("session_id", sessionID, {
            httpOnly: true,
            sameSite: "strict",
            // maxAge: 60 * 60 * 24 * 7,   // 7 days TTL
            maxAge: 60 * 60,  // 1 hour TTL
            path: "/",
            secure: process.env.NODE_ENV === "production", // Use secure only in production
        });

        return sessionID;
    } catch (error) {
        console.error("Error creating session:", error);
        throw new Error("Failed to create session");
    }
}

export async function getSession(): Promise<SessionType | null> {
    try {
        const cookieStore = await cookies();
        const sessionID = cookieStore.get("session_id")?.value;

        if (!sessionID) {
            return null;
        }

        const session = sessions.get(sessionID);
        return session || null;
    } catch (error) {
        console.error("Error getting session:", error);
        return null;
    }
}

export async function destroySession(): Promise<void> {
    try {
        const cookieStore = await cookies();
        const sessionID = cookieStore.get("session_id")?.value;

        if (sessionID) {
            sessions.delete(sessionID);
        }

        cookieStore.delete("session_id");
    } catch (error) {
        console.error("Error destroying session:", error);
        throw new Error("Failed to destroy session");
    }
}