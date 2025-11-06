import {cookies} from "next/headers";
import redis from "@/lib/redis";

export type SessionType = {
    userId: string;
    createdAt: Date;
}

const SESSION_TTL = 60 * 60; // 1 hour in seconds

const generateRandomHexString = (size: number): string => {
    return Array.from({length: size}, () =>
        Math.floor(Math.random()*16).toString(16)
    ).join('');
}

export async function createSession(userId: string): Promise<string> {
    try {
        const sessionID = generateRandomHexString(16);

        // Store session in Redis with automatic expiration
        const sessionData: SessionType = {
            userId,
            createdAt: new Date()
        };

        await redis.setex(
            `session:${sessionID}`,
            SESSION_TTL,
            JSON.stringify(sessionData)
        );

        const cookieStore = await cookies();
        cookieStore.set("session_id", sessionID, {
            httpOnly: true,
            sameSite: "lax",
            maxAge: SESSION_TTL,
            path: "/",
            secure: process.env.NODE_ENV === "production",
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

        // Get session from Redis
        const sessionData = await redis.get(`session:${sessionID}`);

        if (!sessionData) {
            return null;
        }

        const session: SessionType = JSON.parse(sessionData);

        // Convert createdAt string back to Date object
        session.createdAt = new Date(session.createdAt);

        return session;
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
            // Delete session from Redis
            await redis.del(`session:${sessionID}`);
        }

        cookieStore.delete("session_id");
    } catch (error) {
        console.error("Error destroying session:", error);
        throw new Error("Failed to destroy session");
    }
}