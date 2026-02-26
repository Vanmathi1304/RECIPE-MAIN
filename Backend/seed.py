import os, json
from app import app, db, Recipe

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "US_recipes_null.json")

with open(DATA_FILE, "r", encoding="utf-8") as f:
    raw_data = json.load(f)

recipes = []
if isinstance(raw_data, dict):
    for value in raw_data.values():
        if isinstance(value, dict):
            recipes.append(value)

with app.app_context():
    for r in recipes:
        recipe = Recipe(
            title=r.get("title"),
            cuisine=r.get("cuisine"),
            rating=r.get("rating"),
            total_time=r.get("total_time"),
            serves=r.get("serves"),
            description=r.get("description"),
            nutrients=r.get("nutrients")  # JSON column
        )
        db.session.add(recipe)
    db.session.commit()
    print(f"Seeded {len(recipes)} recipes into SQLite")