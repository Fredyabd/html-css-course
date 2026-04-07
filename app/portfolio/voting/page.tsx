'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

interface Poll {
  id: number
  title: string
  description: string
  options: Option[]
}

interface Option {
  id: number
  text: string
  votes: number
}

export default function VotingPortfolio() {
  const [poll, setPoll] = useState<Poll | null>(null)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [hasVoted, setHasVoted] = useState(false)
  const [totalVotes, setTotalVotes] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    // Mock poll data
    const mockPoll: Poll = {
      id: 1,
      title: 'What\'s your favorite programming language?',
      description: 'Vote for your preferred programming language',
      options: [
        { id: 1, text: 'JavaScript', votes: 45 },
        { id: 2, text: 'Python', votes: 32 },
        { id: 3, text: 'TypeScript', votes: 28 },
        { id: 4, text: 'Rust', votes: 15 }
      ]
    }
    setPoll(mockPoll)
    setTotalVotes(mockPoll.options.reduce((sum, opt) => sum + opt.votes, 0))
  }, [])

  const handleVote = () => {
    if (!selectedOption || !poll) return

    // Simulate voting
    const updatedOptions = poll.options.map(option =>
      option.id === selectedOption
        ? { ...option, votes: option.votes + 1 }
        : option
    )

    setPoll({ ...poll, options: updatedOptions })
    setTotalVotes(prev => prev + 1)
    setHasVoted(true)
  }

  const getPercentage = (votes: number) => {
    return totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0
  }

  const { scrollYProgress } = useScroll()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { stiffness: 300, damping: 30 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 300, damping: 30 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100])
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -200])

  if (!poll) return <div>Loading...</div>

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 bg-black rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
          translateX: '-50%',
          translateY: '-50%'
        }}
      />
      
      {/* Floating Background Elements */}
      <motion.div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{ y: backgroundY }}
      >
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-black opacity-10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </motion.div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Inter:wght@300;400;600;700;800&family=Playfair+Display:wght@700;900&display=swap');
        
        body, html {
          font-family: 'Inter', sans-serif;
        }
        
        .hero-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          letter-spacing: -0.02em;
        }
      `}</style>
      {/* Navigation */}
      <motion.nav 
        className="bg-black border-b border-white relative z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <Image src="/images/bytivate_logo_transparent.png" alt="Bytivate Logo" width={40} height={40} className="h-10 w-10" />
              <Link href="/" className="text-xl md:text-2xl font-bold text-white hero-title">
                Bytivate
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <Link href="/" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">Home</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <Link href="/portfolio" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">Portfolio</Link>
              </motion.div>
                <Link href="/contact" className="bg-blue-600 text-white px-4 py-1.5 rounded-none font-semibold hover:bg-blue-700 transition duration-300 font-mono text-sm">
                  Request Our Services
                </Link>
            </div>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-gray-300 focus:outline-none transition duration-300"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
          {isMenuOpen && (
            <motion.div 
              className="md:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black border-t border-white">
                <Link href="/" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Home</Link>
                <Link href="/portfolio" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Portfolio</Link>
                <Link href="/contact" className="block px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 transition duration-300 rounded font-mono font-semibold text-sm">
                  Request Our Services
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </motion.nav>

      {/* Header */}
      <motion.section 
        className="bg-gradient-to-b from-slate-900/50 to-black border-b border-gray-800 text-white py-12 md:py-16 relative overflow-hidden"
        style={{ y: heroY }}
      >
        <motion.div 
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: false }}
          >Voting System Demo</motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-gray-400"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: false }}
          >A scalable voting platform with real-time results and secure authentication</motion.p>
        </div>
      </motion.section>

      {/* Poll Section */}
      <motion.section 
        className="py-12 md:py-16 relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <motion.div 
            className="bg-white rounded-lg shadow-lg p-6 md:p-8"
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false }}
          >
            <motion.h2 
              className="text-2xl md:text-3xl font-bold text-center mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false }}
            >{poll.title}</motion.h2>
            <motion.p 
              className="text-sm md:text-base text-gray-600 text-center mb-6 md:mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: false }}
            >{poll.description}</motion.p>

            {!hasVoted ? (
              <div className="space-y-4">
                {poll.options.map((option, index) => (
                  <motion.div 
                    key={option.id} 
                    className="flex items-center p-3 md:p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors relative overflow-hidden"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                    viewport={{ once: false }}
                    whileHover={{ scale: 1.02, x: 10 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-100/50 to-transparent opacity-0"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <input
                      type="radio"
                      id={`option-${option.id}`}
                      name="poll-option"
                      value={option.id}
                      onChange={() => setSelectedOption(option.id)}
                      className="mr-3 md:mr-4 w-4 h-4 relative z-10"
                    />
                    <label htmlFor={`option-${option.id}`} className="text-base md:text-lg cursor-pointer flex-1 relative z-10">
                      {option.text}
                    </label>
                  </motion.div>
                ))}
                <motion.div 
                  className="text-center mt-6 md:mt-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: false }}
                >
                  <motion.button
                    onClick={handleVote}
                    disabled={!selectedOption}
                    className="bg-blue-600 text-white px-6 md:px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition text-base md:text-lg relative overflow-hidden group"
                    whileHover={selectedOption ? { scale: 1.05, y: -2 } : {}}
                    whileTap={selectedOption ? { scale: 0.95 } : {}}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <span className="relative z-10">Cast Your Vote</span>
                    <motion.div
                      className="absolute inset-0 bg-blue-700"
                      initial={{ x: "-100%" }}
                      whileHover={selectedOption ? { x: "100%" } : {}}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </motion.div>
              </div>
            ) : (
              <motion.div 
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <motion.h3 
                  className="text-lg md:text-xl font-semibold text-center mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >Results</motion.h3>
                {poll.options.map((option, index) => (
                  <motion.div 
                    key={option.id} 
                    className="mb-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-sm md:text-base">{option.text}</span>
                      <span className="text-gray-600 text-sm md:text-base">{option.votes} votes ({getPercentage(option.votes)}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 md:h-4 overflow-hidden">
                      <motion.div
                        className="bg-blue-600 h-3 md:h-4 rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: `${getPercentage(option.votes)}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
                <motion.p 
                  className="text-center text-gray-600 mt-6 text-sm md:text-base"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >Total votes: {totalVotes}</motion.p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* Features */}
      <motion.section 
        className="py-12 md:py-16 bg-black border-t border-gray-800 relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
        <motion.div 
          className="absolute top-10 right-10 w-20 h-20 border border-white opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-20 left-20 w-16 h-16 border border-white opacity-10"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12 text-white"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: false }}
          >System Features</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'High Scalability', description: 'Designed to handle 11,000+ concurrent users with optimized database queries and caching layers.', color: 'blue' },
              { title: 'Real-time Updates', description: 'Live results using WebSocket connections for instant vote counting and result display.', color: 'purple' },
              { title: 'Security First', description: 'Advanced authentication, vote verification, and fraud prevention measures.', color: 'pink' }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="group text-center p-6 border border-gray-800 rounded-lg bg-gradient-to-b from-slate-900 to-black relative overflow-hidden"
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: false }}
                whileHover={{ 
                  y: -10, 
                  rotateX: 5,
                  rotateY: 3,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                style={{
                  transformStyle: "preserve-3d",
                  borderColor: feature.color === 'blue' ? '#3b82f6' : feature.color === 'purple' ? '#a855f7' : '#ec4899'
                }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: feature.color === 'blue' ? 'rgba(59, 130, 246, 0.1)' : feature.color === 'purple' ? 'rgba(168, 85, 247, 0.1)' : 'rgba(236, 72, 153, 0.1)'
                  }}
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.h3 
                  className="text-lg md:text-xl font-semibold mb-4 text-white group-hover:text-blue-400 transition relative z-10"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {feature.title}
                </motion.h3>
                <motion.p 
                  className="text-sm md:text-base text-gray-400 group-hover:text-gray-300 transition relative z-10"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                >
                  {feature.description}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Back to Portfolio */}
      <motion.section 
        className="py-12 md:py-16 bg-black border-t border-gray-800 relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.div
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <Link href="/portfolio" className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 md:px-8 py-3 rounded-lg font-semibold hover:shadow-xl hover:shadow-blue-500/50 transition inline-block relative overflow-hidden group">
              <span className="relative z-10">← Back to Portfolio</span>
              <motion.div
                className="absolute inset-0 bg-purple-700"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        className="bg-black border-t border-gray-800 py-8 md:py-12 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
        <motion.div 
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            backgroundSize: '200px 200px'
          }}
        />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.p 
            className="text-sm md:text-base text-gray-500"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            &copy; 2024 Bytivate. All rights reserved.
          </motion.p>
        </div>
      </motion.footer>
    </div>
  )
}