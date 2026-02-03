const express = require('express');
const Gun = require('gun');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all origins (needed for file:// protocol)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', '*');
    res.header('Access-Control-Allow-Credentials', 'true');
    
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// Serve Gun.js files
app.use(Gun.serve);

// Main status page
app.get('/', (req, res) => {
    const serverUrl = `https://${req.get('host')}`;
    
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Combat Ops Server</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%);
            color: #fff;
            font-family: 'Segoe UI', 'Arial', sans-serif;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            text-align: center;
            max-width: 650px;
            width: 100%;
        }
        
        .logo {
            font-size: 4rem;
            margin-bottom: 10px;
        }
        
        h1 {
            color: #ff4500;
            font-size: 2.8rem;
            margin-bottom: 5px;
            text-shadow: 0 0 40px rgba(255, 69, 0, 0.6);
            letter-spacing: 3px;
        }
        
        h2 {
            color: #666;
            font-weight: 300;
            font-size: 1.2rem;
            margin-bottom: 40px;
            letter-spacing: 5px;
        }
        
        .status-box {
            background: rgba(0, 255, 0, 0.08);
            border: 2px solid #0f0;
            border-radius: 15px;
            padding: 25px;
            margin: 25px 0;
            box-shadow: 0 0 30px rgba(0, 255, 0, 0.1);
        }
        
        .status-box h3 {
            color: #0f0;
            font-size: 1.8rem;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        
        .status-box .pulse {
            width: 12px;
            height: 12px;
            background: #0f0;
            border-radius: 50%;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0%, 100% { opacity: 1; box-shadow: 0 0 10px #0f0; }
            50% { opacity: 0.5; box-shadow: 0 0 20px #0f0; }
        }
        
        .status-box p {
            color: #888;
            margin-top: 10px;
        }
        
        .url-box {
            background: #111;
            border: 1px solid #333;
            border-radius: 15px;
            padding: 25px;
            margin: 25px 0;
        }
        
        .url-box label {
            color: #888;
            font-size: 0.9rem;
            letter-spacing: 2px;
            display: block;
            margin-bottom: 15px;
        }
        
        .url {
            background: #000;
            border: 1px solid #ff4500;
            border-radius: 8px;
            padding: 18px;
            color: #ff4500;
            font-family: 'Courier New', monospace;
            font-size: 1.1rem;
            word-break: break-all;
            margin-bottom: 15px;
        }
        
        .copy-btn {
            background: linear-gradient(135deg, #ff4500, #ff6a00);
            border: none;
            color: #fff;
            padding: 15px 50px;
            font-size: 1.1rem;
            cursor: pointer;
            border-radius: 8px;
            font-weight: bold;
            letter-spacing: 2px;
            transition: all 0.3s;
            box-shadow: 0 5px 20px rgba(255, 69, 0, 0.3);
        }
        
        .copy-btn:hover {
            transform: translateY(-2px) scale(1.02);
            box-shadow: 0 8px 30px rgba(255, 69, 0, 0.4);
        }
        
        .copy-btn.copied {
            background: linear-gradient(135deg, #0f0, #0a0);
        }
        
        .instructions {
            background: #0a0a0a;
            border-left: 4px solid #ff4500;
            border-radius: 0 15px 15px 0;
            padding: 25px 30px;
            margin: 30px 0;
            text-align: left;
        }
        
        .instructions h4 {
            color: #ff4500;
            font-size: 1.2rem;
            margin-bottom: 20px;
            letter-spacing: 2px;
        }
        
        .instructions ol {
            color: #aaa;
            padding-left: 25px;
            line-height: 2;
        }
        
        .instructions li {
            margin: 8px 0;
        }
        
        .instructions code {
            background: #1a1a1a;
            padding: 3px 10px;
            border-radius: 4px;
            color: #0f0;
            font-family: 'Courier New', monospace;
        }
        
        .footer {
            margin-top: 40px;
            color: #444;
            font-size: 0.85rem;
        }
        
        .footer a {
            color: #ff4500;
            text-decoration: none;
        }
        
        .stats {
            display: flex;
            justify-content: center;
            gap: 40px;
            margin: 20px 0;
        }
        
        .stat {
            text-align: center;
        }
        
        .stat-value {
            color: #ff4500;
            font-size: 1.5rem;
            font-weight: bold;
        }
        
        .stat-label {
            color: #666;
            font-size: 0.8rem;
            letter-spacing: 1px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">🎮</div>
        <h1>COMBAT OPERATIONS</h1>
        <h2>MULTIPLAYER SERVER</h2>
        
        <div class="status-box">
            <h3><span class="pulse"></span> SERVER ONLINE</h3>
            <p>Gun.js Relay Active • Ready for Players</p>
        </div>
        
        <div class="stats">
            <div class="stat">
                <div class="stat-value" id="uptime">0</div>
                <div class="stat-label">UPTIME (MIN)</div>
            </div>
            <div class="stat">
                <div class="stat-value">v2.5</div>
                <div class="stat-label">VERSION</div>
            </div>
            <div class="stat">
                <div class="stat-value">8</div>
                <div class="stat-label">MAX PLAYERS</div>
            </div>
        </div>
        
        <div class="url-box">
            <label>🔗 YOUR SERVER URL</label>
            <div class="url" id="serverUrl">${serverUrl}</div>
            <button class="copy-btn" onclick="copyUrl()">📋 COPY URL</button>
        </div>
        
        <div class="instructions">
            <h4>📋 HOW TO CONNECT YOUR GAME</h4>
            <ol>
                <li>Open your <code>index.html</code> game file</li>
                <li>Click anywhere to start the game</li>
                <li>Look for <strong>REPLIT SERVER</strong> config box (top-right)</li>
                <li>Paste this URL: <code>${serverUrl}</code></li>
                <li>Click <strong>CONNECT</strong> button</li>
                <li>Wait for "✓ Connected" confirmation</li>
                <li>Host or Join a match - you're ready! 🎮</li>
            </ol>
        </div>
        
        <div class="footer">
            Server Time: ${new Date().toLocaleString()}<br>
            Powered by <a href="https://railway.app">Railway</a> + <a href="https://gun.eco">Gun.js</a>
        </div>
    </div>
    
    <script>
        // Copy URL function
        function copyUrl() {
            const url = document.getElementById('serverUrl').textContent;
            navigator.clipboard.writeText(url).then(() => {
                const btn = document.querySelector('.copy-btn');
                btn.textContent = '✓ COPIED!';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = '📋 COPY URL';
                    btn.classList.remove('copied');
                }, 2500);
            });
        }
        
        // Update uptime
        const startTime = Date.now();
        setInterval(() => {
            const minutes = Math.floor((Date.now() - startTime) / 60000);
            document.getElementById('uptime').textContent = minutes;
        }, 60000);
    </script>
</body>
</html>
    `);
});

// API status endpoint
app.get('/status', (req, res) => {
    res.json({
        status: 'online',
        time: Date.now(),
        version: '2.5',
        server: 'Combat Operations Gun.js Relay',
        uptime: process.uptime()
    });
});

// Ping endpoint for health checks
app.get('/ping', (req, res) => {
    res.json({ pong: Date.now() });
});

// Health check for Railway
app.get('/health', (req, res) => {
    res.status(200).json({ healthy: true });
});

// Start the HTTP server
const server = app.listen(PORT, '0.0.0.0', () => {
    console.log('');
    console.log('╔══════════════════════════════════════════════════╗');
    console.log('║                                                  ║');
    console.log('║   🎮  COMBAT OPERATIONS SERVER  🎮               ║');
    console.log('║                                                  ║');
    console.log('╠══════════════════════════════════════════════════╣');
    console.log('║                                                  ║');
    console.log('║   Status:  ✓ ONLINE                              ║');
    console.log('║   Port:    ' + PORT + '                                    ║');
    console.log('║   Gun.js:  ✓ READY                               ║');
    console.log('║                                                  ║');
    console.log('╚══════════════════════════════════════════════════╝');
    console.log('');
    console.log('Waiting for players to connect...');
    console.log('');
});

// Initialize Gun.js with the Express server
const gun = Gun({
    web: server,
    file: 'data'
});

// Log Gun.js peer connections
gun.on('hi', (peer) => {
    const time = new Date().toLocaleTimeString();
    console.log(`[${time}] ➡️  Player connected`);
});

gun.on('bye', (peer) => {
    const time = new Date().toLocaleTimeString();
    console.log(`[${time}] ⬅️  Player disconnected`);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
    console.log('');
    console.log('Server shutting down...');
    server.close(() => {
        console.log('Goodbye! 👋');
        process.exit(0);
    });
});

console.log('Gun.js relay initialized and waiting for connections...');