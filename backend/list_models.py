import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GROQ_API_KEY")
client = Groq(api_key=api_key)

try:
    models = client.models.list()
    print(json.dumps([m.id for m in models.data], indent=2))
except Exception as e:
    print(f"Error: {e}")
