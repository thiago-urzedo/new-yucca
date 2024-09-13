import os
from flask import Flask
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy

from .config import config

# ----------------------------------------------- #

db = SQLAlchemy()


config_mode = os.environ.get('ENVIRONMENT', 'development')

def create_app():
    app = Flask(__name__)
    app.config.from_object(config[config_mode])
    CORS(app)
    
    db.init_app(app)
    
    return app
    