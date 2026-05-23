import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { sendMessage } from '../services/api'

const ChatBox = ({ visionContext, setAvatarState }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(scrollToBottom, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)
    setAvatarState('thinking')

    try {
      const response = await sendMessage(input, visionContext)
      const aiMessage = { role: 'assistant', content: response.response }
      setMessages(prev => [...prev, aiMessage])
      setAvatarState('speaking')
      
      // Return to idle after speaking
      setTimeout(() => setAvatarState('idle'), 2000)
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Error: Could not connect to backend' 
      }])
      setAvatarState('idle')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-full flex flex-col bg-black/30 backdrop-blur-lg rounded-2xl border border-cyan-500/30 p-4">
      <h2 className="text-xl font-semibold mb-4 text-cyan-400">Chat Interface</h2>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-4 scrollbar-thin scrollbar-thumb-cyan-500/50">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-3 rounded-lg ${
              msg.role === 'user' 
                ? 'bg-cyan-600/30 ml-8' 
                : 'bg-purple-600/30 mr-8'
            }`}
          >
            <p className="text-sm">{msg.content}</p>
          </motion.div>
        ))}
        {loading && (
          <div className="flex space-x-2 p-3">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-100" />
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-200" />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask Jarvis anything..."
          className="flex-1 bg-black/50 border border-cyan-500/50 rounded-lg px-4 py-2 focus:outline-none focus:border-cyan-400 text-white placeholder-gray-400"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-2 rounded-lg font-semibold hover:opacity-80 disabled:opacity-50 transition"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default ChatBox
