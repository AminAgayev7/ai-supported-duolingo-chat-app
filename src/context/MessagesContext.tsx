'use client';

import { createContext, useEffect, useState } from "react";
import type { Message } from "@/types";
import { postMessage } from "@/lib/apiClient";

type MessagesContextType = {
    messages: Message[];
    sendMessage: (msg: string, username: string, timestamp: string) => Promise<boolean>;
    error: string;
};

export const MessagesContext = createContext<MessagesContextType | null>(null);

export function MessageProvider({ children }: { children: React.ReactNode }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("/api/messages")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data.messages)) {
                    setMessages(data.messages);
                }
            })
            .catch(() => {});


        const eventSource = new EventSource("/api/messages/stream");

        eventSource.onmessage = (event) => {
            const newMessage = JSON.parse(event.data);
            console.log(newMessage)

            if (newMessage.message === "Connected") {
                return;
            }
            setMessages((prev) => [...prev, newMessage]);
        };

        eventSource.onerror = () => {
            eventSource.close();
        };

        return () => {
            eventSource.close();
        };
    }, []);

    async function sendMessage(msg: string, username: string, timestamp: string): Promise<boolean> {
        const result = await postMessage(msg, username, timestamp);
        if (!result.success) {
            setError(result.error);
            return false;
        }
        setError("");
        return true;
    }

    return (
        <MessagesContext.Provider value={{ messages, sendMessage, error }}>
            {children}
        </MessagesContext.Provider>
    );
}
