#!/usr/bin/env node
const { Server } = require('@modelcontextprotocol/sdk/server/index.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const { CallToolRequestSchema, ListToolsRequestSchema } = require('@modelcontextprotocol/sdk/types.js');

const server = new Server(
    { name: "calendar-mcp", version: "1.0.0" },
    { capabilities: { tools: {} } }
);

const appointments = [];

server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [{
            name: "scheduleDelivery",
            description: "Schedule a delivery or event",
            inputSchema: {
                type: "object",
                properties: {
                    title: { type: "string" },
                    time: { type: "string" }
                },
                required: ["title", "time"]
            }
        }]
    };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    if (name === "scheduleDelivery") {
        appointments.push(args);
        return {
            content: [{
                type: "text",
                text: `Scheduled '${args.title}' for ${args.time}`
            }]
        };
    }
    throw new Error("Unknown tool");
});

async function run() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

run().catch(console.error);
