'use client';

import { useMessages } from "@/hooks/useMessages";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { messageSchema, type MessageType } from "@/lib/zodSchemas";

export default function MessageInput() {
    const { sendMessage, error } = useMessages();
    
    const { register, handleSubmit, resetField, formState: { errors, isSubmitting },
    } = useForm<MessageType>({
        resolver: zodResolver(messageSchema),
        defaultValues: { message: "", username: "Student", timestamp: "" },
    });

    async function onSubmit(data: MessageType) {
        const timestamp = new Date().toISOString().slice(11, 19);
        const success = await sendMessage(data.message, data.username, timestamp);
        if (success) {
            resetField("message");
        }
    }

    return (
        <form className="rounded-lg mt-5 mb-5 w-full" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                <div className="flex flex-col flex-1">
                    <label htmlFor="role" className="text-sm mb-1">Role</label>
                    <select
                        id="role"
                        {...register("username")}
                        className="border p-2 rounded-lg h-11 outline-none w-full bg-gray-800 border-gray-700 text-white"
                    >
                        <option value="Teacher">Teacher</option>
                        <option value="Student">Student</option>
                    </select>
                </div>

                <div className="flex flex-col flex-1">
                    <label htmlFor="message" className="text-sm mb-1">Message</label>
                    <div className="relative">
                        <input
                            id="message"
                            {...register("message")}
                            className="border p-2 pr-10 outline-none w-full border-gray-700 rounded-lg h-11 bg-gray-800 text-white placeholder-gray-500"
                            placeholder="Write a message..."
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-400 disabled:opacity-50"
                        >
                            <FontAwesomeIcon icon={faPaperPlane} />
                        </button>
                    </div>
                </div>
            </div>

            {(errors.message || errors.username) && (
                <div className="text-red-400 text-sm mt-2 bg-red-950/30 border border-red-800/50 rounded-lg px-3 py-2">
                    {errors.username?.message}
                    {errors.message?.message}
                </div>
            )}
            {error && (
                <p className="text-red-400 text-sm mt-2 bg-red-950/30 border border-red-800/50 rounded-lg px-3 py-2">
                    {error}
                </p>
            )}
        </form>
    );
}
