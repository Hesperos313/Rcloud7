"""
app.py — Flask backend for the Rcloud website.

Routes:
  GET  /                    -> renders the homepage
  GET  /api/testimonials    -> JSON list of customer testimonials
  POST /api/contact         -> saves a contact form submission to SQLite

Run with:
    pip install -r requirements.txt
    python app.py
Then open http://127.0.0.1:5000
"""

import re

from flask import Flask, render_template, request, jsonify

from database import init_db, get_all_testimonials, insert_contact

app = Flask(__name__)

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/testimonials", methods=["GET"])
def api_testimonials():
    testimonials = get_all_testimonials()
    return jsonify(testimonials)


@app.route("/api/contact", methods=["POST"])
def api_contact():
    data = request.get_json(silent=True) or {}

    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    project_type = (data.get("project_type") or "Not specified").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not message:
        return jsonify({"error": "Name, email, and message are required."}), 400

    if not EMAIL_RE.match(email):
        return jsonify({"error": "That email address doesn't look right."}), 400

    if len(message) > 4000:
        return jsonify({"error": "Message is too long."}), 400

    insert_contact(name, email, project_type, message)

    return jsonify({"success": True, "message": "Thanks — we'll be in touch soon."}), 201


@app.errorhandler(404)
def not_found(_e):
    return jsonify({"error": "Not found"}), 404


if __name__ == "__main__":
    init_db()
    app.run(debug=True)