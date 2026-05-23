import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPT = """You are Jarvis, a highly intelligent, slightly witty AI assistant. 
You respond in a natural, concise, and helpful manner. You adapt to the user's language."""

class OpenAIService:
    @staticmethod
    async def chat(messages: list, vision_context: str = None):
        """Generate chat response with optional vision context"""
        try:
            # Add vision context if available
            if vision_context:
                messages.append({
                    "role": "system",
                    "content": f"Visual context: {vision_context}"
                })
            
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "system", "content": SYSTEM_PROMPT}] + messages,
                temperature=0.7,
                max_tokens=500
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Error: {str(e)}"
    
    @staticmethod
    async def text_to_speech(text: str):
        """Convert text to speech using OpenAI TTS"""
        try:
            response = client.audio.speech.create(
                model="tts-1",
                voice="onyx",
                input=text
            )
            return response.content
        except Exception as e:
            raise Exception(f"TTS Error: {str(e)}")
