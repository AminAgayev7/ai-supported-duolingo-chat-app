
import { NextResponse } from "next/server";
import { addClient, removeClient } from "@/lib/broadcast";

export async function GET() {
    let controller: ReadableStreamDefaultController | null = null;

    const stream = new ReadableStream({
        start(ctrl) {
            controller = ctrl;
            addClient(ctrl);

            ctrl.enqueue(`data: ${JSON.stringify({ message: "Connected" })}\n\n`);
        },
        cancel() {
            if (controller) {
                removeClient(controller);
            }
        },
    });

    return new NextResponse(stream, {
        headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
        },
    });
}
