type Client = ReadableStreamDefaultController;
import { AiMessageType } from "./zodSchemas";
let clients: Client[] = [];

export function addClient(controller: Client) {
    clients.push(controller);
}

export function removeClient(controller: Client) {
    clients = clients.filter((c) => c !== controller);
}

export function broadcastMessage(message: unknown) {
    const dead: Client[] = [];
    clients.forEach((client) => {
        try {
            client.enqueue(`data: ${JSON.stringify(message)}\n\n`);
        } catch {
            dead.push(client);
        }
    });
    if (dead.length) {
        clients = clients.filter((c) => !dead.includes(c));
    }
}
