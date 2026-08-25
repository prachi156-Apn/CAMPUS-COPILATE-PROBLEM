import json
import os
import firebase_admin
from firebase_admin import credentials, firestore, auth, storage
from app.config import settings

db = None
bucket = None

def init_firebase():
    global db, bucket
    try:
        if not firebase_admin._apps:
            if settings.FIREBASE_CLIENT_EMAIL and settings.FIREBASE_PRIVATE_KEY:
                cred_dict = {
                    "type": "service_account",
                    "project_id": settings.FIREBASE_PROJECT_ID,
                    "private_key": settings.FIREBASE_PRIVATE_KEY.replace("\\n", "\n"),
                    "client_email": settings.FIREBASE_CLIENT_EMAIL,
                    "token_uri": "https://oauth2.googleapis.com/token",
                }
                cred = credentials.Certificate(cred_dict)
                firebase_admin.initialize_app(cred, {
                    'projectId': settings.FIREBASE_PROJECT_ID,
                    'storageBucket': f"{settings.FIREBASE_PROJECT_ID}.appspot.com"
                })
            else:
                # Default application credentials or mock fallback
                firebase_admin.initialize_app()

        db = firestore.client()
        print("Firebase Admin SDK initialized successfully.")
    except Exception as e:
        print(f"Warning: Firebase Admin initialization using fallback mode ({e})")
        db = None

def get_db():
    global db
    if db is None:
        init_firebase()
    return db
