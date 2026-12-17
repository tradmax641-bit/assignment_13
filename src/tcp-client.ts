
import { createConnection } from "node:net";
import { createInterface } from "node:readline";

const client = createConnection(
    {
        host: "0.tcp.eu.ngrok.io",
        port: 27025
    },
    () => {
        console.log("Connected to server!");

        const input = createInterface({
            input: process.stdin
        });

        input.on("line", (message: string) => {
            client.write(message + "\n");
        });
    }
);

client.on("error", (error: Error) => {
    console.error("Connection error:", error.message);
});