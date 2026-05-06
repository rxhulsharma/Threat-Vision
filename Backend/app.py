from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from pymongo import MongoClient
from dotenv import load_dotenv
from config import Config

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config["JWT_SECRET_KEY"] = Config.SECRET_KEY

jwt = JWTManager(app)

try:
    client = MongoClient(Config.MONGO_URI)
    db = client.get_database()
    app.config["DB"] = db
    print("MongoDB connected")
except Exception as e:
    print("Database connection failed:", e)
    raise

from routes.auth_routes import auth_bp
from routes.safety_routes import safety_bp
from routes.network_routes import network_bp
from routes.breach_routes import breach_bp
from routes.file_routes import file_bp

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(safety_bp, url_prefix="/api/safety")
app.register_blueprint(network_bp, url_prefix="/api/network")
app.register_blueprint(breach_bp, url_prefix="/api/breach")
app.register_blueprint(file_bp, url_prefix="/api/file")

print("Routes registered")

@app.route("/")
def home():
    return jsonify({
        "message": "Threat Vision Backend Running",
        "modules": [
            "Auth",
            "Safety Checker",
            "Network Scanner",
            "Breach Checker",
            "File Analyzer"
        ],
        "status": "OK"
    })

@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Endpoint not found"}), 404

@app.errorhandler(500)
def internal_error(e):
    return jsonify({"error": "Internal server error"}), 500

if __name__ == "__main__":
    print("Starting Threat Vision Backend...")
    app.run(debug=True)