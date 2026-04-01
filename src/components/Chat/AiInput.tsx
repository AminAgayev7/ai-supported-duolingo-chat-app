'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { aiMessageSchema } from "@/lib/zodSchemas";
import { AiMessageType } from '../../lib/zodSchemas';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

export default function AiInput({ setMessages }: { setMessages: any }) {

    const { register, handleSubmit, resetField } = useForm<AiMessageType>({
        defaultValues: { message: "", timestamp: "" },
        resolver: zodResolver(aiMessageSchema),
    });

    const onSubmit = async (data: AiMessageType) => {
        data.timestamp = new Date().toISOString().slice(11, 19);

        setMessages((prev: any) => [...prev, { role: "user", text: data.message, timestamp: data.timestamp }]);
        resetField("message");
        resetField("timestamp");

        try {
            const res = await fetch("/api/ai", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: data.message, timestamp: data.timestamp })
            });

            const reader = res.body!.getReader();
            /*
            we get a promise when we are doing fetching process,
            after awaiting the promise, we get a response object,
            and we can access the body of the response as a stream.
            inside of body we get something called ReadableStream,
            and we can use the getReader() method to read the stream chunk by chunk.
            After using getReader() we get a method called read() 
            which returns a promise that resolves to an object with two properties: done and value.
            done is a boolean that indicates whether the stream has been fully read, 
            and value is a Uint8Array containing the chunk of data that was read.
            We decode it in frontend using TextDecoder, 
            and we can update the state with the new chunk of text as it arrives, 
            allowing us to display the AI's response in real-time as it is generated.
            */
            const decoder = new TextDecoder();

            setMessages((prev: any) => [...prev, { role: "ai", text: "", timestamp: data.timestamp }]);

            while (true) {
                const { done, value } = await reader.read();
                if (done) {
                    break;
                }
                const chunk = decoder.decode(value);
                setMessages((prev: any) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = {
                        role: "ai",
                        text: updated[updated.length - 1].text + chunk,
                        timestamp: data.timestamp
                    };
                    return updated;
                });
            }
        } catch (error) {
            console.error("Error sending AI message:", error);
        }
    };

    return (
        <form className="pt-3 pb-1 px-2 rounded-lg flex flex-row relative w-full" onSubmit={handleSubmit(onSubmit)}>
            <input
                id="message"
                {...register("message")}
                className="border p-2 pr-10 outline-none w-full border-gray-700 rounded-lg h-11 bg-gray-800 text-white placeholder-gray-500"
                placeholder="Ask AI..."
            />
            <button
                type="submit"
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-400 disabled:opacity-50"
            >
                <FontAwesomeIcon icon={faPaperPlane} />
            </button>
        </form>
    );
}
