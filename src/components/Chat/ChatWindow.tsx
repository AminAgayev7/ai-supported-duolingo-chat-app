'use client';

import { useMessages } from "@/hooks/useMessages";
import MessageComponent from "./Message";
import { isTeacherMessage } from "@/utils/typeGuards";
import type { MessageValidation } from "@/types";
export default function ChatWindow() {
    const { messages } = useMessages();
    return (
        <div className="rounded-lg w-full h-56 sm:h-72 md:h-80 lg:h-96 overflow-y-auto">
            {messages.length === 0 && (
                <p className="text-gray-500 text-sm text-center mt-8">No messages yet. Start the conversation!</p>
            )}
            {
                messages.map((msg, index) => {
                    if (isTeacherMessage(msg)) {
                        const permissions: MessageValidation<"Teacher"> = {
                            canModerate: true,
                            canDelete: true
                        }
                        return (
                            <MessageComponent key={index} msg={msg} permissions={permissions}></MessageComponent>
                        )
                    }
                    const permissions: MessageValidation<"Student"> = {
                        canModerate: false,
                        canDelete: false,
                    };
                    return (
                        <MessageComponent
                            key={index}
                            msg={msg}
                            permissions={permissions}
                        />
                    )
                })
            }
        </div>
    );
}
