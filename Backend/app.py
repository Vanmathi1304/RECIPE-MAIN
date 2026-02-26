from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import os
import re
import json

# ----------------------
# App Setup
# ----------------------
app = Flask(__name__)
CORS(app)

# SQLite DB in the same folder
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "recipes.db")
app.config["SQLALCHEMY_DATABASE_URI"] = f"sqlite:///{DB_PATH}"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# ----------------------
# Recipe Model
# ----------------------
class Recipe(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255))
    cuisine = db.Column(db.String(255))
    rating = db.Column(db.Float)
    total_time = db.Column(db.Float)
    serves = db.Column(db.String(50))
    description = db.Column(db.Text)
    nutrients = db.Column(db.JSON)  # Important column

# ----------------------
# Helper Functions
# ----------------------
def clean_number(value):
    if value is None:
        return None
    match = re.search(r"[\d.]+", str(value))
    return float(match.group()) if match else None

def safe_lower(value):
    return str(value).lower() if value else ""

def extract_calories(recipe):
    nutrients = recipe.nutrients if recipe.nutrients else {}
    return clean_number(nutrients.get("calories"))

# ----------------------
# Routes
# ----------------------
@app.route("/")
def home():
    total = Recipe.query.count()
    return jsonify({
        "message": "Backend running successfully",
        "recipes_loaded": total
    })

@app.route("/recipes", methods=["GET"])
def get_recipes():
    page = request.args.get("page", default=1, type=int)
    limit = request.args.get("limit", default=15, type=int)
    if limit > 50:
        limit = 50

    recipes = Recipe.query.all()
    # Sort by rating DESC
    sorted_recipes = sorted(recipes, key=lambda r: r.rating or 0, reverse=True)

    start = (page - 1) * limit
    end = start + limit

    data = [
        {
            "id": r.id,
            "title": r.title,
            "cuisine": r.cuisine,
            "rating": r.rating,
            "total_time": r.total_time,
            "serves": r.serves,
            "description": r.description,
            "nutrients": r.nutrients
        } for r in sorted_recipes[start:end]
    ]

    return jsonify({
        "page": page,
        "limit": limit,
        "total": len(sorted_recipes),
        "data": data
    })

@app.route("/recipes/search", methods=["GET"])
def search_recipes():
    title = safe_lower(request.args.get("title"))
    cuisine = safe_lower(request.args.get("cuisine"))
    rating = request.args.get("rating")
    total_time = request.args.get("total_time")
    calories = request.args.get("calories")

    results = Recipe.query.all()

    if title:
        results = [r for r in results if title in safe_lower(r.title)]
    if cuisine:
        results = [r for r in results if cuisine in safe_lower(r.cuisine)]
    if rating:
        r_val = clean_number(rating)
        if r_val is not None:
            results = [r for r in results if r.rating is not None and r.rating >= r_val]
    if total_time:
        t_val = clean_number(total_time)
        if t_val is not None:
            results = [r for r in results if r.total_time is not None and r.total_time <= t_val]
    if calories:
        c_val = clean_number(calories)
        if c_val is not None:
            results = [r for r in results if extract_calories(r) is not None and extract_calories(r) <= c_val]

    data = [
        {
            "id": r.id,
            "title": r.title,
            "cuisine": r.cuisine,
            "rating": r.rating,
            "total_time": r.total_time,
            "serves": r.serves,
            "description": r.description,
            "nutrients": r.nutrients
        } for r in results
    ]

    return jsonify({
        "count": len(results),
        "data": data
    })

# ----------------------
# Initialize DB & Run
# ----------------------
with app.app_context():
    db.create_all()  # Create tables if they don't exist

if __name__ == "__main__":
    app.run(debug=True)