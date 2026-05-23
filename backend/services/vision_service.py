import os
import base64
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class VisionService:
    @staticmethod
    async def analyze_image(image_data: str):
        """Analyze image using OpenAI Vision"""
        try:
            # Remove data URL prefix if present
            if "base64," in image_data:
                image_data = image_data.split("base64,")[1]
            
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {
                                "type": "text",
                                "text": "Analyze this image. Provide: 1) List of objects, 2) Scene description, 3) Helpful suggestions. Format as JSON."
                            },
                            {
                                "type": "image_url",
                                "image_url": {
                                    "url": f"data:image/jpeg;base64,{image_data}"
                                }
                            }
                        ]
                    }
                ],
                max_tokens=300
            )
            
            content = response.choices[0].message.content
            
            # Parse response into structured format
            return {
                "description": content,
                "objects": [],
                "suggestions": []
            }
        except Exception as e:
            raise Exception(f"Vision Error: {str(e)}")
