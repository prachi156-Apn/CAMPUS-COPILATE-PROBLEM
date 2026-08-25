from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.routers.ai import router as ai_router
from app.routers.complaints import router as complaints_router
from app.routers.events import events_router, insights_router

app = FastAPI(
    title="Campus Copilot Backend API",
    description="Your College, One AI - Backend services powered by FastAPI, Firebase & Gemini 3.7",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ai_router)
app.include_router(complaints_router)
app.include_router(events_router)
app.include_router(insights_router)

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "Campus Copilot FastAPI", "env": settings.APP_ENV}
