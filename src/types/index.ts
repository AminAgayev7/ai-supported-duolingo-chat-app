export type Role = "Teacher" | "Student";

export type Message<T extends Role = Role> = {
    message: string;
    username: T;
    timestamp: string;
};

export type MessageValidation <T extends Role> = T extends "Teacher" ? { canModerate: true; canDelete: true }
: { canModerate: false; canDelete: false };
