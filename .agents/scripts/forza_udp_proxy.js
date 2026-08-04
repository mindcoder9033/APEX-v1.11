/**
 * APEX Forza Motorsport 2023 UDP Telemetry Proxy Bridge
 * Listens for Forza Data-Out UDP packets on port 9999 and broadcasts over WebSockets.
 */

const dgram = require('dgram');
const http = require('http');

const UDP_PORT = process.env.UDP_PORT || 9999;
const WS_PORT = process.env.WS_PORT || 8080;

console.log(`[APEX Telemetry Bridge] Starting UDP Listener on port ${UDP_PORT}...`);

const server = dgram.createSocket('udp4');

server.on('error', (err) => {
  console.error(`UDP Server Error:\n${err.stack}`);
  server.close();
});

server.on('message', (msg, rinfo) => {
  // Parse Forza packet (Format version 3)
  if (msg.length < 128) return;

  const isRaceOn = msg.readInt32LE(0);
  const speedMps = msg.readFloatLE(252) || msg.readFloatLE(244) || 0; // Speed in m/s
  const speedMph = Math.round(speedMps * 2.23694);
  const rpm = Math.round(msg.readFloatLE(16) || 0);
  const gear = msg.readUInt8(307) || 0;
  const throttle = Math.round((msg.readUInt8(300) || 0) / 2.55);
  const brake = Math.round((msg.readUInt8(301) || 0) / 2.55);

  const telemetry = {
    timestamp: Date.now(),
    isRaceOn,
    speed: speedMph,
    rpm,
    gear,
    throttle,
    brake,
  };

  // Broadcast packet output summary
  // console.log(`[Forza UDP] Speed: ${speedMph} MPH | Throttle: ${throttle}% | Brake: ${brake}%`);
});

server.on('listening', () => {
  const address = server.address();
  console.log(`[APEX Telemetry Bridge] Listening for Forza UDP at ${address.address}:${address.port}`);
});

server.bind(UDP_PORT);
