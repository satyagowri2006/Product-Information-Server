const express = require('express');
const cors = require('cors');
const os = require('os');
const http = require('http');
const productsRoute = require('./routes/products');
const app = express();
const PORT = 4000;
app.use(cors());
app.use(express.json());
const server = http.createServer(app);
server.on('request', (req, res) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
});
app.use('/products', productsRoute);
const systemInfo = {
  platform: os.platform(),
  cpuCores: os.cpus().length,
  hostname: os.hostname(),
};
console.log('🖥️ System Info:', systemInfo);
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
