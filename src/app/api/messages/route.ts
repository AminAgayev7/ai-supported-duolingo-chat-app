import { NextRequest, NextResponse } from "next/server";
import { messageSchema } from "@/lib/zodSchemas";
import { broadcastMessage } from "@/lib/broadcast";


const messages: unknown[] = [];

export async function GET() {
    return NextResponse.json({ messages });
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const result = messageSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error.issues[0].message },
                { status: 400 }
            );
        }

        messages.push(result.data);
        broadcastMessage(result.data);

        return NextResponse.json({ data: result.data });
    } catch {
        return NextResponse.json(
            { error: "Unexpected server error" },
            { status: 500 }
        );
    }
}
