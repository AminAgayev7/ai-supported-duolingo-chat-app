'use client';

import { useState } from "react";
import AiChat from "./AiChat";
import AiInput from "./AiInput";

export default function AiContainer() {
    const [messages, setMessages] = useState<any[]>([]);

    return (
        <div className="w-full lg:max-w-xl xl:max-w-2xl flex flex-col justify-between p-3 sm:p-4 rounded-lg bg-gray-800/50 border border-gray-700 min-h-64 lg:min-h-0">
            <AiChat messages={messages} />
            <AiInput setMessages={setMessages} /> 
        </div>
    );
}