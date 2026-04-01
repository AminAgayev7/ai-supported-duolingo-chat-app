# DUOLINGO-INSIGHTS.md

## What it does
A Duolingo-style real-time chat where users pick a role — **Teacher** or **Student** — and exchange messages. Teachers get moderation permissions, Students do not. All messages are validated before being accepted and synced to all connected clients instantly via SSE.
 
## Type Safety Layers
 
- **Generic types** — `Message<T extends Role>` ties each message to a role. `MessageValidation<T>` uses conditional types to derive the correct permissions at compile-time.
- **Zod schema** — `messageSchema` validates input on both the client (via `react-hook-form`) and the server. Catches empty messages, length violations, and inappropriate words.
- **Type guard** — `isTeacherMessage()` narrows `Message` to `Message<"Teacher">` at runtime so the correct permissions object is passed to each component safely.
 
## Data Flow
Form submit → Zod validation → POST `/api/messages` → server validates again → broadcasts via SSE → `MessagesContext` updates state → `ChatWindow` re-renders.
 
## Limitations
- Messages are stored in-memory and lost on server restart.
- No authentication — anyone can pick any role.