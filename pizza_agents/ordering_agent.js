const { McpClientWrapper } = require('./mcp_client');
const path = require('path');

// Path to the Generated Server
const SERVER_PATH = path.resolve(__dirname, '../openapi_mcp_system/generated-server/index.js');

class OrderingAgent {
    constructor() {
        this.mcp = new McpClientWrapper(SERVER_PATH);
    }

    async initialize() {
        await this.mcp.connect();
    }

    async processUserRequest(userText) {
        console.log(`[OrderingAgent] Processing: "${userText}"`);

        // --- SIMULATED LLM REASONING ---
        // In a real agent, we would send the tools list + user text to an LLM.
        // Here we use regex for the demo to be self-contained without API keys.

        const tools = await this.mcp.listTools();

        let action = null;

        if (userText.toLowerCase().includes('menu')) {
            action = { tool: 'getMenu', args: {} };
        }
        else if (userText.toLowerCase().includes('order') && userText.toLowerCase().includes('margherita')) {
            // "Extract" parameters
            action = {
                tool: 'createOrder',
                args: {
                    items: [{ pizzaId: 'p1', quantity: 1 }],
                    customerName: "John Doe",
                    deliveryAddress: "123 Main St"
                }
            };
        }
        else if (userText.toLowerCase().includes('status') || userText.toLowerCase().includes('track')) {
            // Heuristic: user might provide an ID, but for demo we'll fail if no ID or mock it.
            // Let's assume the user context has the ID from previous turn? 
            // For now, if they mention an ID like 'ord_xxx', use it.
            const match = userText.match(/ord_\d+/);
            if (match) {
                action = { tool: 'getOrder', args: { orderId: match[0] } };
            }
        }

        if (!action) {
            return {
                agent: "OrderingAgent",
                response: "I didn't understand. Try asking for the menu or ordering a Margherita."
            };
        }

        // Execute Tool
        console.log(`[OrderingAgent] Decided to call tool: ${action.tool}`);
        try {
            const result = await this.mcp.callTool(action.tool, action.args);

            // Parse result content
            const contentText = result.content[0].text;
            let data = contentText;
            try { data = JSON.parse(contentText); } catch (e) { }

            return {
                agent: "OrderingAgent",
                toolCalled: action.tool,
                result: data,
                response: `I've processed your request using ${action.tool}.`
            };
        } catch (error) {
            return {
                agent: "OrderingAgent",
                error: error.message
            };
        }
    }
}

module.exports = { OrderingAgent };
