from . import db
from .tag import recipe_tags
from datetime import datetime

class Recipe(db.Model):
    __tablename__ = 'recipes'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    ingredients = db.Column(db.Text, nullable=False)
    instructions = db.Column(db.Text, nullable=False)
    image_url = db.Column(db.String(500))
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    reviews = db.relationship('Review', backref='recipe', lazy=True, cascade='all, delete-orphan')
    tags = db.relationship('Tag', secondary=recipe_tags, backref='recipes')

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'ingredients': self.ingredients,
            'instructions': self.instructions,
            'image_url': self.image_url,
            'user_id': self.user_id,
            'author': self.author.username,
            'created_at': self.created_at.isoformat(),
            'tags': [t.to_dict() for t in self.tags],
            'review_count': len(self.reviews)
        }
