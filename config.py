import os
from dotenv import load_dotenv
load_dotenv()

DATABASE_URL = "sqlite:///./translator.db"
JWT_SECRET = os.getenv("JWT_SECRET", "super-secret-change-this")
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days
