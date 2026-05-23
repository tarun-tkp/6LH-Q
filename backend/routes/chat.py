from fastapi import APIRouter
from pydantic import BaseModel
from services.openai_service import OpenAIService
from services.memory_service import memory_service

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"
    vision_context: str = None

@router.post("/")
async def chat(request: ChatRequest):
    """Handle chat requests with context"""
    try:
        # Get conversation history
        history = memory_service.get_history(request.session_id)
        
        # Add user message to history
        memory_service.add_message(request.session_id, "user", request.message)
        
        # Get AI response
        response = await OpenAIService.chat(
            messages=history + [{"role": "user", "content": request.message}],
            vision_context=request.vision_context
        )
        
        # Add assistant response to history
        memory_service.add_message(request.session_id, "assistant", response)
        
        return {"response": response}
    except Exception as e:
        return {"error": str(e)}

@router.delete("/history/{session_id}")
async def clear_history(session_id: str):
    """Clear conversation history"""
    memory_service.clear_history(session_id)
    return {"message": "History cleared"}
