let map = null;
let markers = [];

export function loadLoginMap(container) {

    container.innerHTML = `
        <h2>Login Intelligence Map</h2>

        <div style="margin-bottom:15px;">
            <input id="ipInput"
                   placeholder="Enter IP to trace (leave empty for current IP)"
                   style="padding:8px; width:320px; border-radius:6px;">

            <button id="traceBtn" style="padding:8px 14px;">
                Trace IP
            </button>

            <button id="resetBtn" style="padding:8px 14px; margin-left:8px;">
                Reset
            </button>
        </div>

        <!-- ✅ FIX: height added -->
        <div id="loginMap" style="height:500px; border-radius:10px;"></div>
    `;

    if (map !== null) {
        map.remove();
        map = null;
        markers = [];
    }

    loadLeaflet(initMap);
}

function loadLeaflet(callback) {

    if (window.L) return callback();

    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet/dist/leaflet.css";
    document.head.appendChild(css);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet/dist/leaflet.js";
    script.onload = callback;
    document.body.appendChild(script);
}

function initMap() {

    map = L.map("loginMap", {
        maxZoom: 18,
        minZoom: 2
    });

    L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        { attribution: "© OpenStreetMap © CartoDB" }
    ).addTo(map);

    map.fitWorld();

    traceCurrentIP();

    // ✅ safer event binding
    document.getElementById("traceBtn").onclick = () => {
        const ip = document.getElementById("ipInput").value.trim();
        ip ? traceIP(ip) : traceCurrentIP();
    };

    document.getElementById("resetBtn").onclick = resetMap;
}

/* ============================= */
/* ADD MARKER                    */
/* ============================= */

function addMarker(lat, lon, label, city, country) {

    const icon = L.divIcon({
        className: "pulse-marker",
        html: `<div class="pulse-core"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });

    const marker = L.marker([lat, lon], { icon }).addTo(map);

    marker.bindPopup(`
        <b>${label}</b><br>
        ${city || ""}${city && country ? ", " : ""}${country || ""}
    `);

    markers.push(marker);

    map.flyTo([lat, lon], 6, { duration: 2 });
}

/* ============================= */
/* RESET MAP                     */
/* ============================= */

function resetMap() {

    markers.forEach(marker => map.removeLayer(marker));
    markers = [];

    document.getElementById("ipInput").value = "";

    map.fitWorld();
}

/* ============================= */
/* CURRENT IP                    */
/* ============================= */

function traceCurrentIP() {

    fetch("https://ipapi.co/json/")
        .then(res => res.json())
        .then(data => {

            if (!data.latitude) return;

            addMarker(
                data.latitude,
                data.longitude,
                "Current Location",
                data.city,
                data.country_name
            );
        })
        .catch(() => alert("Failed to fetch current IP"));
}

/* ============================= */
/* TRACE SPECIFIC IP             */
/* ============================= */

function traceIP(ip) {

    fetch(`https://ipapi.co/${ip}/json/`)
        .then(res => res.json())
        .then(data => {

            if (!data.latitude) {
                alert("Invalid or private IP address.");
                return;
            }

            addMarker(
                data.latitude,
                data.longitude,
                ip,
                data.city,
                data.country_name
            );
        })
        .catch(() => alert("Unable to trace IP."));
}