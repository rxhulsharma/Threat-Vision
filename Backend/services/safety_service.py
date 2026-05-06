import requests
import socket
from urllib.parse import urlparse

def analyze_website(url):
    try:
        parsed = urlparse(url)
        hostname = parsed.netloc or parsed.path

        # 🌍 Get IP
        ip = socket.gethostbyname(hostname)

        # 🌐 Request site
        response = requests.get(url, timeout=5)

        headers = response.headers

        # 🔐 SSL check
        ssl_valid = url.startswith("https")

        # 🛡️ Security headers
        security_headers = {
            "HSTS": "Strict-Transport-Security" in headers,
            "CSP": "Content-Security-Policy" in headers,
            "X-Frame": "X-Frame-Options" in headers
        }

        # ⚠️ Risk calculation
        risk = "Low"
        if not ssl_valid:
            risk = "High"
        elif not all(security_headers.values()):
            risk = "Medium"

        return {
            "ip": ip,
            "ssl": ssl_valid,
            "headers": security_headers,
            "risk": risk
        }

    except Exception as e:
        return {"error": str(e)}