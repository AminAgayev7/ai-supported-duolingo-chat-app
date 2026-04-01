import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from 'next/server';
import { AiMessageType } from "@/lib/zodSchemas";
import { aiMessageSchema } from "@/lib/zodSchemas";
const datas: AiMessageType[] = [];

export async function GET() {
    return NextResponse.json({ datas });
}

export async function POST(request: NextRequest) {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const data = await request.json();
        const validatedData = aiMessageSchema.safeParse(data);
        if (!validatedData.success) {
            return NextResponse.json({ error: "Invalid message format" }, { status: 400 });
        }
        datas.push(validatedData.data);

        const result = await ai.models.generateContentStream({
            model: "gemini-2.5-flash",
            contents: validatedData.data.message,
            config: {
                systemInstruction: "You are a helpful assistant for language learning. Answer the user's question in a clear and concise manner, providing explanations and examples when necessary and answer user prompts in the language they are propmting in.",
            }
        });

        const stream = new ReadableStream({
            async start(controller) {
                for await (const chunk of result) {
                    if (chunk.text) {
                        controller.enqueue(new TextEncoder().encode(chunk.text));
                    }
                }
                controller.close();
            },
        });

        return new NextResponse(stream, {
            headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
    } catch (err) {
        console.error("Error in AI route:", err);
        return NextResponse.json({ error: "Failed to get response from AI" }, { status: 500 });
    }
}
