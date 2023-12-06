from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

from .config import config

# ----------------------------------------------- #

db = SQLAlchemy()

def create_app(config_mode):
    app = Flask(__name__)
    app.config.from_object(config[config_mode])
    CORS(app)
    
    db.init_app(app)
    
    return app
    