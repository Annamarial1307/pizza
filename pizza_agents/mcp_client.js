const { Client } = require("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = require("@modelcontextprotocol/sdk/client/stdio.js");

class McpClientWrapper {
    constructor(serverScriptPath) {
        this.transport = new StdioClientTransport({
            command: "node",
            args: [serverScriptPath]
        });
        this.client = new Client(
            { name: "agent-client", version: "1.0.0" },
            { capabilities: {} }
        );
    }

    async connect() {
        await this.client.connect(this.transport);
        console.log("Connected to MCP Server.");
    }

    async listTools() {
        const result = await this.client.listTools();
        return result.tools;
    }

    async callTool(name, args) {
        return await this.client.callTool({
            name,
            arguments: args
        });
    }

    async close() {
        // SDK doesn't always expose a clean close on transport, but we can exit.
    }
}

module.exports = { McpClientWrapper };
