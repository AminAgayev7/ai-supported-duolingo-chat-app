import { z } from "zod";

const INAPPROPRIATE_WORDS = ["spam", "hate", "abuse", "violence", "offensive", "inappropriate"];

export const messageSchema = z.object({
    message: z
        .string()
        .min(1, "Message cannot be empty")
        .max(200, "Message too long")
        .refine(
            (val) => !INAPPROPRIATE_WORDS.some((w) => val.toLowerCase().includes(w)),
            { message: "Inappropriate content detected" }
        ),
    username: z.enum(["Teacher", "Student"], {
        message: "Please select a role",
    }),
    timestamp: z.string(),
});


export const aiMessageSchema = z.object({
    message: z
        .string()
        .min(1, "Message cannot be empty")
        .max(200, "Message too long")
        .refine(
            (val) => !INAPPROPRIATE_WORDS.some((w) => val.toLowerCase().includes(w)),
            { message: "Inappropriate content detected" }
        ),
    timestamp: z.string(),
});
export type MessageType = z.infer<typeof messageSchema>;
export type AiMessageType = z.infer<typeof aiMessageSchema>;
