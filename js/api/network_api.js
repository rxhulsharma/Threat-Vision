export async function scanNetwork(ip) {

    try {
        const res = await fetch("http://127.0.0.1:5000/api/network/scan", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ ip })
        });

        let data;
        try {
            data = await res.json();
        } catch {
            throw new Error("Invalid server response");
        }

        if (!res.ok) {
            throw new Error(data.error || "Network scan failed");
        }

        return {
            open_ports: data.open_ports || [],
            services: data.services || {},
            message: data.message || "Scan completed"
        };

    } catch (err) {
        console.error("Network API Error:", err.message);

        return {
            error: err.message || "Failed to scan network",
            open_ports: []
        };
    }
}