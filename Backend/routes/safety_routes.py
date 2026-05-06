from flask import Blueprint, request, jsonify
from services.safety_service import analyze_website

safety_bp = Blueprint("safety", __name__)

@safety_bp.route("/check", methods=["POST"])
def check_website():
    data = request.get_json()
    url = data.get("url")

    if not url:
        return jsonify({"error": "URL required"}), 400

    result = analyze_website(url)
    return jsonify(result)