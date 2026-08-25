import os
import json
from google import genai
from google.genai import types
from app.config import settings

client = None

def get_genai_client():
    global client
    if client is None:
        client = genai.Client(
            api_key=settings.GEMINI_API_KEY,
            http_options={'headers': {'User-Agent': 'aistudio-build'}}
        )
    return client
