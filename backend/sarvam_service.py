import os
from dotenv import load_dotenv
from sarvamai import SarvamAI
from prompts import get_news_prompt
load_dotenv()
API_KEY = os.getenv("SARVAM_API_KEY")
if not API_KEY:
    raise ValueError("Sarvam API key not found in .env")
client = SarvamAI(api_subscription_key=API_KEY)
def generate_news(incident:str, language:str):
    prompt = get_news_prompt(incident,language)
    response = client.chat.completions_v2(
        model = "sarvam-105b",
        messages = [
            {
                "role":"user",
                "content":prompt
            }
        ],
        temperature = 0.8,
        max_tokens = 700
    )
    news = response.choices[0].message.content
    return news