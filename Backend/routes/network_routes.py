from flask import Blueprint, request, jsonify
import socket

network_bp = Blueprint("network", __name__)

COMMON_PORTS = [21, 22, 23, 25, 53, 80, 110, 139, 143, 443, 445, 8080]

PORT_SERVICES = {
    21: "FTP",
    22: "SSH",
    23: "Telnet",
    25: "SMTP",
    53: "DNS",
    80: "HTTP",
    110: "POP3",
    139: "NetBIOS",
    143: "IMAP",
    443: "HTTPS",
    445: "SMB",
    8080: "HTTP-Alt"
}

@network_bp.route("/scan", methods=["POST"])
def scan_network():
    data = request.get_json()
    target = data.get("ip")

    if not target:
        return jsonify({"error": "IP required"}), 400

    open_ports = []
    services = {}

    try:
        for port in COMMON_PORTS:
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(0.5)

            result = sock.connect_ex((target, port))

            if result == 0:
                open_ports.append(port)
                services[str(port)] = PORT_SERVICES.get(port, "Unknown")

            sock.close()

        return jsonify({
            "target": target,
            "open_ports": open_ports,
            "services": services,
            "message": "Scan completed"
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500