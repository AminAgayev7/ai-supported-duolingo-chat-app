import type { Message, MessageValidation, Role } from "@/types";


type MessageProps<T extends Role> = {
    msg: Message<T>;
    permissions: MessageValidation<T>;
};

export default function MessageComponent<T extends Role>({ msg, permissions }: MessageProps<T>) {
    return (
        <div className="p-2 mt-1 border relative flex flex-col rounded-lg bg-blue-950/50 border-blue-800/50 min-h-16">
            <div className="pl-1 flex items-center gap-2">
                <span className="bg-blue-950/50 text-blue-400 border border-blue-800/50 text-xs rounded-full px-2 py-0.5">
                    {msg.username}
                </span>
                {permissions.canModerate && (
                    <span className="text-xs text-yellow-400 border border-yellow-700 rounded-full px-2 py-0.5">
                        Moderator
                    </span>
                )}
            </div>
            <p className="pl-2.5 pr-12 pt-1 pb-1 wrap-break-word">{msg.message}</p>
            <p className="absolute right-0 bottom-0 text-xs text-gray-400 p-1">{msg.timestamp}</p>
        </div>
    );
}
