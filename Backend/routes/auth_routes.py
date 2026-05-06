# ==================================================
# 🔐 AUTH ROUTES - THREAT VISION
# ==================================================

from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity,
    get_jwt
)
from datetime import datetime, timedelta
from functools import wraps
import bcrypt
import requests

auth_bp = Blueprint("auth", __name__)


# ==================================================
# 🔒 ADMIN REQUIRED DECORATOR
# ==================================================
def admin_required(fn):
    @wraps(fn)
    @jwt_required()
    def wrapper(*args, **kwargs):
        claims = get_jwt()
        if claims.get("role") != "admin":
            return jsonify({"error": "Admin access required"}), 403
        return fn(*args, **kwargs)
    return wrapper


# ==================================================
# 📝 REGISTER
# ==================================================
@auth_bp.route("/register", methods=["POST"])
def register():
    try:
        db = current_app.config["DB"]
        users = db["users"]

        data = request.get_json()
        if not data:
            return jsonify({"error": "Invalid request body"}), 400

        name = data.get("username")
        email = data.get("email")
        password = data.get("password")

        if not name or not email or not password:
            return jsonify({"error": "All fields required"}), 400

        if users.find_one({"email": email}):
            return jsonify({"error": "User already exists"}), 400

        hashed_pw = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt())

        users.insert_one({
            "name": name,
            "email": email,
            "password": hashed_pw,
            "role": "user",
            "risk_score": 0,
            "locked_until": None,
            "is_blocked": False,
            "created_at": datetime.utcnow()
        })

        return jsonify({"message": "User registered successfully"}), 201

    except Exception as e:
        print("REGISTER ERROR:", e)
        return jsonify({"error": "Internal server error"}), 500


# ==================================================
# 🔑 LOGIN
# ==================================================
@auth_bp.route("/login", methods=["POST"])
def login():
    try:
        db = current_app.config["DB"]
        users = db["users"]
        logs = db["login_logs"]

        data = request.get_json()
        if not data:
            return jsonify({"error": "Invalid request body"}), 400

        email = data.get("email")
        password = data.get("password")

        if not email or not password:
            return jsonify({"error": "Email and password required"}), 400

        user = users.find_one({"email": email})
        if not user:
            return jsonify({"error": "Invalid email or password"}), 401

        # 🚫 Blocked
        if user.get("is_blocked"):
            return jsonify({"error": "Account permanently blocked"}), 403

        # 🔒 Temporary lock
        locked_until = user.get("locked_until")
        if locked_until:
            now = datetime.utcnow()
            if now < locked_until:
                remaining = int((locked_until - now).total_seconds())
                return jsonify({
                    "error": "Account temporarily locked",
                    "retry_after_seconds": remaining
                }), 403
            else:
                users.update_one(
                    {"email": email},
                    {"$set": {"risk_score": 0, "locked_until": None}}
                )

        # 🔐 Password check
        if not bcrypt.checkpw(password.encode("utf-8"), user["password"]):
            new_score = user.get("risk_score", 0) + 20
            update_data = {"risk_score": new_score}

            if new_score >= 100:
                update_data["locked_until"] = datetime.utcnow() + timedelta(minutes=10)

            users.update_one({"email": email}, {"$set": update_data})

            logs.insert_one({
                "email": email,
                "status": "FAILED",
                "timestamp": datetime.utcnow(),
                "risk_score": new_score
            })

            return jsonify({
                "error": "Invalid email or password",
                "risk_score": new_score
            }), 401

        # =====================================
        # ✅ SUCCESS LOGIN
        # =====================================

        users.update_one(
            {"email": email},
            {"$set": {"risk_score": 0, "locked_until": None}}
        )

        user_role = user.get("role", "user")
        username = user.get("name", email)

        access_token = create_access_token(
            identity=email,
            additional_claims={"role": user_role}
        )

        # 🌍 CAPTURE USER IP
        ip_address = request.headers.get("X-Forwarded-For", request.remote_addr)

        if ip_address and "," in ip_address:
            ip_address = ip_address.split(",")[0]

        location_data = None

        try:
            response = requests.get(f"https://ipapi.co/{ip_address}/json/")

            if response.status_code == 200:
                geo = response.json()

                location_data = {
                    "lat": geo.get("latitude"),
                    "lon": geo.get("longitude"),
                    "city": geo.get("city"),
                    "region": geo.get("region"),
                    "country": geo.get("country_name")
                }

        except Exception as geo_error:
            print("IP GEO ERROR:", geo_error)

        # 📝 Save login log
        logs.insert_one({
            "email": email,
            "status": "SUCCESS",
            "timestamp": datetime.utcnow(),
            "ip_address": ip_address,
            "location": location_data
        })

        return jsonify({
            "message": "Login successful",
            "access_token": access_token,
            "username": username,
            "role": user_role
        }), 200

    except Exception as e:
        print("LOGIN ERROR:", str(e))
        return jsonify({"error": "Internal server error"}), 500


# ==================================================
# 👤 PROFILE
# ==================================================
@auth_bp.route("/profile", methods=["GET"])
@jwt_required()
def profile():
    try:
        email = get_jwt_identity()
        db = current_app.config["DB"]

        user = db["users"].find_one({"email": email}, {"password": 0})

        if not user:
            return jsonify({"error": "User not found"}), 404

        user["_id"] = str(user["_id"])
        return jsonify(user), 200

    except Exception as e:
        print("PROFILE ERROR:", e)
        return jsonify({"error": "Internal server error"}), 500


# ==================================================
# 👑 ADMIN DASHBOARD
# ==================================================
@auth_bp.route("/admin/dashboard", methods=["GET"])
@admin_required
def admin_dashboard():
    return jsonify({
        "message": "Welcome Admin 👑",
        "status": "Admin access granted"
    }), 200