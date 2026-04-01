import type { Message } from "@/types";

export function isTeacherMessage(msg: Message): msg is Message<"Teacher">{
    return msg.username === "Teacher";
}
