import { motion } from 'framer-motion'

const Avatar = ({ state }) => {
  // Animation variants for different states
  const variants = {
    idle: {
      scale: [1, 1.05, 1],
      opacity: [0.7, 0.9, 0.7],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
    },
    listening: {
      scale: [1, 1.2, 1],
      opacity: [0.8, 1, 0.8],
      transition: { duration: 1, repeat: Infinity, ease: "easeInOut" }
    },
    thinking: {
      scale: [1, 1.1, 1],
      rotate: [0, 180, 360],
      transition: { duration: 2, repeat: Infinity, ease: "linear" }
    },
    speaking: {
      scale: [1, 1.15, 0.95, 1.15, 1],
      transition: { duration: 0.6, repeat: Infinity, ease: "easeInOut" }
    }
  }

  const glowColors = {
    idle: 'rgba(59, 130, 246, 0.5)',
    listening: 'rgba(34, 197, 94, 0.7)',
    thinking: 'rgba(168, 85, 247, 0.7)',
    speaking: 'rgba(249, 115, 22, 0.7)'
  }

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer glow rings */}
      <motion.div
        className="absolute w-80 h-80 rounded-full"
        style={{
          background: `radial-gradient(circle, ${glowColors[state]} 0%, transparent 70%)`,
          filter: 'blur(40px)'
        }}
        animate={variants[state]}
      />
      
      {/* Main orb */}
      <motion.div
        className="relative w-64 h-64 rounded-full flex items-center justify-center"
        style={{
          background: `radial-gradient(circle, ${glowColors[state]}, transparent)`,
          boxShadow: `0 0 60px ${glowColors[state]}, inset 0 0 60px ${glowColors[state]}`
        }}
        animate={variants[state]}
      >
        {/* Inner core */}
        <motion.div
          className="w-32 h-32 rounded-full bg-white"
          style={{
            boxShadow: `0 0 40px ${glowColors[state]}`
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            transition: { duration: 1.5, repeat: Infinity }
          }}
        />
      </motion.div>

      {/* State indicator */}
      <div className="absolute bottom-0 text-center">
        <p className="text-sm uppercase tracking-wider text-cyan-300 font-semibold">
          {state}
        </p>
      </div>
    </div>
  )
}

export default Avatar
