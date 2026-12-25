from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel, Field

from sarvam_service import generate_news


app = FastAPI(
    title="Gully News API",
    description="AI-powered comedy news generator",
    version="1.0.0"
)


# CORS configuration

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class NewsRequest(BaseModel):
    incident: str = Field(min_length=5, max_length=1000)
    language: str = "te"


@app.get("/api/health")
def health_check():
    return {
        "status": "running",
        "project": "Gully News"
    }


@app.post("/api/generate-news")
def create_news(request: NewsRequest):

    if request.language not in ["te", "en"]:
        raise HTTPException(
            status_code=400,
            detail="Unsupported language"
        )

    try:
        result = generate_news(
            request.incident,
            request.language
        )

        return {
            "success": True,
            "language": request.language,
            "news": result
        }

    except Exception as error:
        print("Sarvam API error:", str(error))

        raise HTTPException(
            status_code=502,
            detail="News generation failed. Please try again."
        )