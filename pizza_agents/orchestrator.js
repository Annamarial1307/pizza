const { OrderingAgent } = require('./ordering_agent');
const { SchedulingAgent } = require('./scheduling_agent');

async function main() {
    // 1. Setup Agents
    const orderingAgent = new OrderingAgent();
    const schedulingAgent = new SchedulingAgent();

    await orderingAgent.initialize();
    await schedulingAgent.initialize();

    // 2. Simulate User Input
    // In a real app, this comes from CLI args or a loop.
    const userQuery = process.argv[2] || "I'd like to order a large Margherita pizza please.";

    console.log(`\n\n--- User: "${userQuery}" ---\n`);

    // 3. Ordering Phase
    const orderResult = await orderingAgent.processUserRequest(userQuery);
    console.log("[Orchestrator] Ordering Agent Result:", JSON.stringify(orderResult, null, 2));

    // 4. Coordination Phase
    // If the order resulted in a successful transaction with order details, pass to Scheduler
    if (orderResult.toolCalled === 'createOrder' && orderResult.result) {
        console.log("\n--- Handover to Scheduling Agent ---\n");
        const scheduleResult = await schedulingAgent.processOrderUpdate(orderResult.result);
        console.log("[Orchestrator] Scheduling Agent Result:", JSON.stringify(scheduleResult, null, 2));
    }

    // 5. Done
    process.exit(0);
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
