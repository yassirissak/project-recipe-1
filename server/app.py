from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate
from config import Config
from models import db

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)
db.init_app(app)
JWTManager(app)
Migrate(app, db)

from routes import auth_bp, recipes_bp, reviews_bp, favorites_bp

app.register_blueprint(auth_bp, url_prefix='/auth')
app.register_blueprint(recipes_bp, url_prefix='/recipes')
app.register_blueprint(reviews_bp)
app.register_blueprint(favorites_bp, url_prefix='/favorites')

if __name__ == '__main__':
    app.run(debug=True)
