from . import db

class Favorite(db.Model):
    __tablename__ = 'favorites'

    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), primary_key=True)
    recipe_id = db.Column(db.Integer, db.ForeignKey('recipes.id'), primary_key=True)

    def to_dict(self):
        return {'user_id': self.user_id, 'recipe_id': self.recipe_id}
