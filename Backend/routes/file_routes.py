from flask import Blueprint, request, jsonify
from services.file_service import analyze_file

file_bp = Blueprint("file", __name__)

@file_bp.route("/analyze", methods=["POST"])
def analyze():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    result = analyze_file(file)

    return jsonify(result)