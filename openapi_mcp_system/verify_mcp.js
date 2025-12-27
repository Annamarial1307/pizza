const { spawn } = require('child_process');
const path = require('path');

const SERVER_PATH = path.join(__dirname, 'generated-server/index.js');
const server = spawn('node', [SERVER_PATH], { stdio: ['pipe', 'pipe', 'inherit'] });

let buffer = '';

server.stdout.on('data', (data) => {
    const chunk = data.toString();
    console.log('[SERVER OUT]:', chunk);
    buffer += chunk;

    // Check for JSON-RPC messages (simplified)
    const lines = buffer.split('\n');
    lines.forEach(line => {
        if (!line.trim()) return;
        try {
            const msg = JSON.parse(line);
            console.log('Received JSON:', msg);

            if (msg.result && msg.result.tools) {
                console.log('SUCCESS: Retrieved tools:', msg.result.tools.map(t => t.name));
                process.exit(0);
            }
        } catch (e) {
            // Partial line or not JSON
        }
    });
});

const listToolsReq = {
    jsonrpc: "2.0",
    id: 1,
    method: "tools/list",
    params: {}
};

// Give it a moment to start
setTimeout(() => {
    const reqStr = JSON.stringify(listToolsReq) + "\n";
    console.log('Sending:', reqStr);
    server.stdin.write(reqStr);
}, 1000);

// Timeout
setTimeout(() => {
    console.error('TIMEOUT');
    process.exit(1);
}, 5000);
