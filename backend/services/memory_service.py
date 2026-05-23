class MemoryService:
    """Simple in-memory conversation storage"""
    
    def __init__(self):
        self.sessions = {}
    
    def get_history(self, session_id: str):
        """Retrieve conversation history"""
        return self.sessions.get(session_id, [])
    
    def add_message(self, session_id: str, role: str, content: str):
        """Add message to history"""
        if session_id not in self.sessions:
            self.sessions[session_id] = []
        
        self.sessions[session_id].append({
            "role": role,
            "content": content
        })
        
        # Keep only last 20 messages
        if len(self.sessions[session_id]) > 20:
            self.sessions[session_id] = self.sessions[session_id][-20:]
    
    def clear_history(self, session_id: str):
        """Clear conversation history"""
        if session_id in self.sessions:
            del self.sessions[session_id]

# Global instance
memory_service = MemoryService()
