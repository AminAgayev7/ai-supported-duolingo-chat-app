import type { Metadata } from "next";
import "./globals.css";
import { MessageProvider } from "@/context/MessagesContext";

export const metadata: Metadata = {
    title: "Duolingo Classroom Chat",
    description: "Type-safe classroom chat system built with Next.js and TypeScript",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="h-full antialiased">
            <body className="min-h-full flex flex-col font-sans">
                <MessageProvider>{children}</MessageProvider>
            </body>
        </html>
    );
}
