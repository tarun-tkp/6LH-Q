from fastapi import APIRouter
from pydantic import BaseModel
from services.vision_service import VisionService

router = APIRouter()

class VisionRequest(BaseModel):
    image: str  # Base64 encoded image

@router.post("/analyze")
async def analyze_image(request: VisionRequest):
    """Analyze image using Vision AI"""
    try:
        result = await VisionService.analyze_image(request.image)
        return result
    except Exception as e:
        return {"error": str(e)}
