import { useState, useRef, useEffect } from 'react'
import { analyzeImage } from '../services/api'

const CameraFeed = ({ onCapture, setAvatarState }) => {
  const [stream, setStream] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    startCamera()
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (error) {
      console.error('Camera access denied:', error)
    }
  }

  const captureImage = async () => {
    if (!videoRef.current || !canvasRef.current) return

    const canvas = canvasRef.current
    const video = videoRef.current
    
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0)
    
    const imageData = canvas.toDataURL('image/jpeg')
    
    setAnalyzing(true)
    setAvatarState('thinking')
    
    try {
      const analysis = await analyzeImage(imageData)
      setResult(analysis)
      onCapture(analysis.description)
      setAvatarState('idle')
    } catch (error) {
      console.error('Analysis failed:', error)
      setAvatarState('idle')
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="h-full flex flex-col bg-black/30 backdrop-blur-lg rounded-2xl border border-cyan-500/30 p-4">
      <h2 className="text-xl font-semibold mb-4 text-cyan-400">Vision System</h2>
      
      {/* Video Feed */}
      <div className="relative mb-4 rounded-lg overflow-hidden border-2 border-cyan-500/50">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-auto"
        />
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Capture Button */}
      <button
        onClick={captureImage}
        disabled={analyzing}
        className="w-full bg-gradient-to-r from-green-500 to-cyan-500 py-3 rounded-lg font-semibold hover:opacity-80 disabled:opacity-50 transition mb-4"
      >
        {analyzing ? 'Analyzing...' : 'Capture & Analyze'}
      </button>

      {/* Analysis Result */}
      {result && (
        <div className="bg-black/50 rounded-lg p-3 text-sm">
          <p className="text-cyan-300 font-semibold mb-2">Analysis:</p>
          <p className="text-gray-300">{result.description}</p>
        </div>
      )}
    </div>
  )
}

export default CameraFeed
