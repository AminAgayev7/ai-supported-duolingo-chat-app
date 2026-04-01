import type { MessageType } from "./zodSchemas";

type ApiSuccess<T> = { success: true; data: T };
type ApiError = { success: false; error: string };
type ApiResponse<T> = ApiSuccess<T> | ApiError;

export async function postMessage(
    message: string,
    username: string,
    timestamp: string
): Promise<ApiResponse<MessageType>> {
    try {
        const res = await fetch("/api/messages", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message, username, timestamp }),
        });

        const data = await res.json();

        if (!res.ok) {
            return { success: false, error: data.error ?? "Failed to send message" };
        }

        return { success: true, data: data.data };
    } catch {
        return { success: false, error: "Network error" };
    }
}
