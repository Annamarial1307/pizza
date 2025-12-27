const { McpClientWrapper } = require('./mcp_client');
const path = require('path');

const SERVER_PATH = path.resolve(__dirname, 'mock_calendar_server.js');

class SchedulingAgent {
    constructor() {
        this.mcp = new McpClientWrapper(SERVER_PATH);
    }

    async initialize() {
        await this.mcp.connect();
    }

    async processOrderUpdate(orderData) {
        console.log(`[SchedulingAgent] Received order update:`, orderData);

        // Logical Glue: If order has estimated delivery time, schedule it.
        if (orderData.estimatedDeliveryTime) {
            const time = orderData.estimatedDeliveryTime;
            const title = `Pizza Delivery for Order ${orderData.id}`;

            console.log(`[SchedulingAgent] Scheduling delivery...`);
            try {
                const result = await this.mcp.callTool('scheduleDelivery', {
                    title,
                    time
                });
                return {
                    agent: "SchedulingAgent",
                    action: "Scheduled",
                    details: result.content[0].text
                };
            } catch (e) {
                return { error: e.message };
            }
        }
        return { message: "No scheduling needed yet." };
    }
}

module.exports = { SchedulingAgent };
