import requests
from flask import Blueprint, request, jsonify
import os

breach_bp = Blueprint("breach", __name__)

HIBP_API_KEY = os.getenv("HIBP_API_KEY")

@breach_bp.route("/check", methods=["POST"])
def check_breach():
    data = request.get_json()
    email = data.get("email")

    if not email:
        return jsonify({"error": "Email required"}), 400

    try:
        url = f"https://haveibeenpwned.com/api/v3/breachedaccount/{email}?truncateResponse=false"

        headers = {
            "hibp-api-key": HIBP_API_KEY,
            "user-agent": "threat-vision-app"
        }

        res = requests.get(url, headers=headers)

        if res.status_code == 404:
            return jsonify({
                "breached": False,
                "message": "No breaches found"
            })

        if res.status_code != 200:
            return jsonify({"error": "API error"}), res.status_code

        breaches = res.json()

        return jsonify({
            "breached": True,
            "count": len(breaches),
            "breaches": [b["Name"] for b in breaches]
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500