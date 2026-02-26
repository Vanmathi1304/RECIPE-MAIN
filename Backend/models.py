from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Recipe(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    cuisine = db.Column(db.String(100))
    rating = db.Column(db.Float)
    total_time = db.Column(db.Integer)
    serves = db.Column(db.Integer)
    description = db.Column(db.Text)
    nutrition = db.Column(db.JSON)  # store as JSON

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "cuisine": self.cuisine,
            "rating": self.rating,
            "total_time": self.total_time,
            "serves": self.serves,
            "description": self.description,
            "nutrition": self.nutrition
        }