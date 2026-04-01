import MessageInput from "@/components/Chat/MessageInput";
import ChatWindow from "@/components/Chat/ChatWindow";
import ErrorBoundary from "@/components/ErrorBoundary";
import AiContainer from "@/components/Chat/AiContainer";

export default function Home() {
    return (
        <div className="flex flex-col lg:flex-row justify-center items-stretch min-h-screen p-3 sm:p-4 lg:p-6 gap-4">
            <div className="w-full lg:max-w-xl xl:max-w-2xl flex flex-col p-4 sm:p-5 rounded-lg shadow-lg shadow-gray-700 bg-gray-900/50 border-green-500 border-t-8">
                <h1 className="text-xl sm:text-2xl lg:text-4xl font-extrabold text-center lg:text-left mb-1">
                    Duolingo Classroom Chat
                </h1>
                <ErrorBoundary>
                    <MessageInput />
                    <ChatWindow />
                </ErrorBoundary>
            </div>
            <AiContainer />
        </div>
    );
}
