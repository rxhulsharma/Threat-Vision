from flask import Blueprint, jsonify

dashboard_bp = Blueprint("dashboard", __name__)

# ==================================
# 📊 Dashboard Overview
# ==================================
@dashboard_bp.route("/overview", methods=["GET"])
def dashboard_overview():
    return jsonify({
        "module": "Dashboard",
        "status": "Active",
        "stats": {
            "total_users": 124,
            "active_threats": 3,
            "blocked_ips": 12,
            "system_health": "Good"
        }
    }), 200


# ==================================
# 📈 Threat Summary
# ==================================
@dashboard_bp.route("/threat-summary", methods=["GET"])
def threat_summary():
    return jsonify({
        "critical": 1,
        "high": 2,
        "medium": 5,
        "low": 8
    }), 200