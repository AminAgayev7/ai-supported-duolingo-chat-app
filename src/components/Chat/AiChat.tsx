export default function AiChat({ messages }: { messages: any[] }) {
    return (
        <div className="rounded-lg w-full flex-1 h-56 sm:h-72 lg:h-80 overflow-y-auto">
            {messages.map((msg, i) => (
                <div key={i} className="p-2 mt-1 border relative rounded-lg flex items-center bg-blue-950/50 border-blue-800/50 min-h-16">
                    <h1>
                        <strong>{msg.role === "user" ? "You" : "AI"}:</strong> {msg.text}
                    </h1>
                    <small className="text-gray-500 ml-2 absolute right-0 bottom-0">{msg.timestamp}</small>
                </div>
            ))}
        </div>
    );
}