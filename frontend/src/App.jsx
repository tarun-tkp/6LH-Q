import { useState } from 'react'
import Avatar from './components/Avatar'
import ChatBox from './components/ChatBox'
import CameraFeed from './components/CameraFeed'
import VoiceControls from './components/VoiceControls'

function App() {
  const [avatarState, setAvatarState] = useState('idle')
  const [visionContext, setVisionContext] = useState(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto h-screen flex flex-col">
        {/* Header */}
        <header className="text-center py-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            JARVIS DASHBOARD
          </h1>
        </header>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 overflow-hidden">
          {/* Left Panel - Camera */}
          <div className="lg:col-span-1">
            <CameraFeed 
              onCapture={setVisionContext}
              setAvatarState={setAvatarState}
            />
          </div>

          {/* Center - Avatar */}
          <div className="lg:col-span-1 flex items-center justify-center">
            <Avatar state={avatarState} />
          </div>

          {/* Right Panel - Chat */}
          <div className="lg:col-span-1">
            <ChatBox 
              visionContext={visionContext}
              setAvatarState={setAvatarState}
            />
          </div>
        </div>

        {/* Bottom Bar - Voice Controls */}
        <div className="py-4">
          <VoiceControls setAvatarState={setAvatarState} />
        </div>
      </div>
    </div>
  )
}

export default App
