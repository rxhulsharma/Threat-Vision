import { scanNetwork } from "../api/network_api.js";

export function loadNetworkScanner(content) {

    content.innerHTML = `
        <div class="page">
            <h1>Network Scanner</h1>

            <div class="card">
                <h3>Scan IP Address</h3>
                <input id="ipInput" type="text" placeholder="192.168.1.1">
                <button id="scanBtn" class="btn">Scan</button>
            </div>

            <div class="card">
                <h3>Open Ports</h3>
                <ul id="portList">
                    <li>Enter IP and scan...</li>
                </ul>
            </div>
        </div>
    `;

    const btn = document.getElementById("scanBtn");
    const input = document.getElementById("ipInput");
    const portList = document.getElementById("portList");

    btn.addEventListener("click", async () => {

        const ip = input.value.trim();

        if (!ip) {
            portList.innerHTML = "<li>⚠️ Enter IP address</li>";
            return;
        }

        portList.innerHTML = "<li>🔍 Scanning...</li>";

        const result = await scanNetwork(ip);

        if (result.error) {
            portList.innerHTML = `<li>❌ ${result.error}</li>`;
            return;
        }

        if (!result.open_ports.length) {
            portList.innerHTML = "<li>✅ No open ports found</li>";
            return;
        }

        portList.innerHTML = result.open_ports.map(port => {
            const service = result.services?.[port] || "Unknown";
            return `<li>⚠️ Port ${port} (${service}) is OPEN</li>`;
        }).join("");
    });
}