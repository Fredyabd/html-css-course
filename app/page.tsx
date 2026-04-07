'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { FaCode, FaShoppingCart, FaMobileAlt } from 'react-icons/fa'
import AnimatedCube from '@/components/AnimatedCube'
import FlyingWords from '@/components/FlyingWords'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const smoothMouseX = useSpring(mouseX, { stiffness: 300, damping: 30 })
  const smoothMouseY = useSpring(mouseY, { stiffness: 300, damping: 30 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // Parallax transforms
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100])
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const floatingY1 = useTransform(scrollYProgress, [0, 1], [0, -300])
  const floatingY2 = useTransform(scrollYProgress, [0, 1], [0, -150])
  const floatingY3 = useTransform(scrollYProgress, [0, 1], [0, -400])

  return (
    <div className="min-h-screen bg-white font-sans relative overflow-hidden">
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
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-black opacity-10 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              y: useTransform(scrollYProgress, [0, 1], [0, Math.random() * -200 - 100])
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
        
        {/* Floating geometric shapes */}
        <motion.div 
          className="absolute top-20 left-10 w-32 h-32 border border-black opacity-5"
          style={{ y: floatingY1 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute top-40 right-20 w-24 h-24 border border-black opacity-5"
          style={{ y: floatingY2 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-40 left-1/4 w-16 h-16 border border-black opacity-5"
          style={{ y: floatingY3 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Inter:wght@300;400;600;700;800&family=Playfair+Display:wght@700;900&display=swap');
        
        body, html {
          font-family: 'Inter', sans-serif;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes glowPulse {
          0%, 100% {
            text-shadow: 0 0 10px rgba(59, 130, 246, 0.5), 0 0 20px rgba(139, 92, 246, 0.3);
          }
          50% {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 0 0 40px rgba(139, 92, 246, 0.5);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }

        .fade-in-down {
          animation: fadeInDown 0.8s ease-out;
        }

        .hero-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          letter-spacing: -0.02em;
        }
        
        .mono-font {
          font-family: 'Space Mono', monospace;
        }
        }
      `}</style>
      {/* Navigation */}
      <nav className="bg-black border-b border-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <Image src="/images/bytivate_logo_transparent.png" alt="Bytivate Logo" width={40} height={40} className="h-10 w-10" />
              <Link href="/" className="text-2xl font-bold text-white hero-title">
                Bytivate
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono relative">
                  Home
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/portfolio" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono relative">
                  Portfolio
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/about" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono relative">
                  About
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/contact" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono relative">
                  Contact
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </Link>
              </motion.div>
              
              <Link href="/contact" className="bg-blue-600 text-white px-4 py-1.5 rounded-none font-semibold hover:bg-blue-700 transition duration-300 font-mono text-sm">
                Request Our Services
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white focus:outline-none transition duration-300"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path fillRule="evenodd" clipRule="evenodd" d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 0 1 1.414 1.414l-4.828 4.829 4.828 4.828z"/>
                  ) : (
                    <path fillRule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"/>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div 
              className="md:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black border-t border-white">
                <motion.div whileHover={{ scale: 1.02, x: 5 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Home</Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02, x: 5 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/portfolio" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Portfolio</Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02, x: 5 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/about" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">About</Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02, x: 5 }} whileTap={{ scale: 0.98 }}>
                  <Link href="/contact" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Contact</Link>
                </motion.div>
                <Link href="/contact" className="block px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 transition duration-300 rounded font-mono font-semibold text-sm">
                  Request Our Services
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <motion.section 
        className="relative w-full min-h-screen bg-white text-black flex items-center justify-center overflow-hidden"
        style={{ y: heroY }}
      >
        {/* Animated background grid */}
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
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />

        {/* Light streaks */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-full"
          animate={{
            background: [
              'linear-gradient(45deg, transparent 0%, rgba(0,0,0,0.02) 50%, transparent 100%)',
              'linear-gradient(45deg, transparent 0%, rgba(0,0,0,0.05) 50%, transparent 100%)',
              'linear-gradient(45deg, transparent 0%, rgba(0,0,0,0.02) 50%, transparent 100%)'
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 w-full z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center min-h-screen">
            {/* Left Content */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: false }}
            >
              <motion.h1 
                className="text-6xl md:text-8xl font-black mb-6 leading-tight hero-title text-black"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: false }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: false }}
                >
                  Digital
                </motion.span>{" "}
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  viewport={{ once: false }}
                >
                  Excellence
                </motion.span>
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg leading-relaxed font-light"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                viewport={{ once: false }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.8 }}
                  viewport={{ once: false }}
                >
                  We create cutting-edge websites, ecommerce platforms, and interactive applications
                </motion.span>{" "}
                <motion.span
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 1.0 }}
                  viewport={{ once: false }}
                >
                  that drive exceptional results for businesses worldwide.
                </motion.span>
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                viewport={{ once: false }}
              >
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link href="/portfolio" className="bg-black text-white px-8 py-4 rounded-none font-semibold hover:bg-gray-900 transition duration-300 transform hover:scale-105 text-center font-mono relative overflow-hidden group">
                    <span className="relative z-10">View Our Work</span>
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link href="/contact" className="border-2 border-black text-black px-8 py-4 rounded-none font-semibold hover:bg-black hover:text-white transition duration-300 text-center font-mono relative overflow-hidden group">
                    <span className="relative z-10">Get Started</span>
                    <motion.div
                      className="absolute inset-0 bg-black"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right - Animated Cube */}
            <motion.div 
              className="flex justify-center items-center"
              initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
              viewport={{ once: false }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
              style={{
                rotateY: useTransform(scrollYProgress, [0, 0.2], [0, 15])
              }}
            >
              <AnimatedCube />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Flying Words Animation Section */}
      <div className="relative h-screen bg-gradient-to-b from-white to-gray-50 overflow-hidden">
        <FlyingWords />
      </div>

      {/* Services Section */}
      <motion.section 
        className="py-20 md:py-32 bg-black text-white border-t border-gray-800 relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
        {/* Background particles for services */}
        <motion.div className="absolute inset-0 opacity-10">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false }}
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-bold mb-4 hero-title"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: false }}
            >
              Our Services
            </motion.h2>
            <motion.p 
              className="text-gray-400 text-lg max-w-2xl mx-auto font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: false }}
            >
              Comprehensive digital solutions tailored to your business needs
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white text-black border border-black rounded-none p-8 shadow-lg hover:shadow-xl transition">
              <FaCode className="text-4xl mb-4 text-blue-600 group-hover:text-blue-700 transition" />
              <h3 className="text-2xl font-bold mb-4 group-hover:underline transition">
                Web Development
              </h3>
              <p className="text-gray-700 group-hover:text-gray-800 transition">
                Modern, responsive websites built with cutting-edge technologies and best practices.
              </p>
            </div>
            <div className="group bg-white text-black border border-black rounded-none p-8 shadow-lg hover:shadow-xl transition">
              <FaShoppingCart className="text-4xl mb-4 text-green-600 group-hover:text-green-700 transition" />
              <h3 className="text-2xl font-bold mb-4 group-hover:underline transition">
                E-Commerce
              </h3>
              <p className="text-gray-700 group-hover:text-gray-800 transition">
                Scalable online stores optimized for conversions and seamless user experience.
              </p>
            </div>
            
            <div className="group bg-white text-black border border-black rounded-none p-8 shadow-lg hover:shadow-xl transition">
              <FaMobileAlt className="text-4xl mb-4 text-purple-600 group-hover:text-purple-700 transition" />
              <h3 className="text-2xl font-bold mb-4 group-hover:underline transition">
                Interactive Apps
              </h3>
              <p className="text-gray-700 group-hover:text-gray-800 transition">
                Powerful, engaging applications that drive user engagement and business growth.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Portfolio Preview */}
      <motion.section 
        className="py-20 md:py-32 bg-white text-black border-t border-black relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
        {/* Animated background elements */}
        <motion.div 
          className="absolute top-10 right-10 w-20 h-20 border border-black opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-20 left-20 w-16 h-16 border border-black opacity-10"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: false }}
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-bold mb-4 hero-title"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: false }}
            >
              Featured Projects
            </motion.h2>
            <motion.p 
              className="text-gray-700 text-lg max-w-2xl mx-auto font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: false }}
            >
              Explore our latest work and portfolio showcases
            </motion.p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              className="group bg-black text-white rounded-none overflow-hidden border border-black relative"
              initial={{ opacity: 0, x: -50, rotateY: -15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: false }}
              whileHover={{ 
                scale: 1.02, 
                rotateY: 5,
                z: 50,
                transition: { duration: 0.3 }
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div 
                className="h-48 md:h-56 bg-gray-300 flex items-center justify-center relative overflow-hidden group-hover:bg-gray-400 transition"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <motion.span 
                  className="text-black text-2xl md:text-3xl font-bold text-center px-4 group-hover:scale-110 transition duration-300 font-mono"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  Ecommerce Store
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
              <div className="p-6 md:p-8">
                <motion.h3 
                  className="text-xl md:text-2xl font-bold mb-3 hero-title"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Modern Ecommerce Platform
                </motion.h3>
                <motion.p 
                  className="text-gray-400 group-hover:text-gray-300 transition mb-4 font-light"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                >
                  A fully functional online store with product catalog, shopping cart, and checkout.
                </motion.p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/portfolio/ecommerce" className="text-white font-mono inline-flex items-center group-hover:underline transition">
                    <motion.span
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                    >
                      View Project
                    </motion.span>
                    <motion.span 
                      className="ml-2 group-hover:translate-x-1 transition"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
            <motion.div 
              className="group bg-black text-white rounded-none overflow-hidden border border-black relative"
              initial={{ opacity: 0, x: 50, rotateY: 15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: false }}
              whileHover={{ 
                scale: 1.02, 
                rotateY: -5,
                z: 50,
                transition: { duration: 0.3 }
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <motion.div 
                className="h-48 md:h-56 bg-gray-300 flex items-center justify-center relative overflow-hidden group-hover:bg-gray-400 transition"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <motion.span 
                  className="text-black text-2xl md:text-3xl font-bold text-center px-4 group-hover:scale-110 transition duration-300 font-mono"
                  whileHover={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  Voting System
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>
              <div className="p-6 md:p-8">
                <motion.h3 
                  className="text-xl md:text-2xl font-bold mb-3 hero-title"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  Interactive Voting Platform
                </motion.h3>
                <motion.p 
                  className="text-gray-400 group-hover:text-gray-300 transition mb-4 font-light"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.2 }}
                >
                  A secure and scalable voting system for polls and elections with real-time results.
                </motion.p>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href="/portfolio/voting" className="text-white font-mono inline-flex items-center group-hover:underline transition">
                    <motion.span
                      whileHover={{ x: 3 }}
                      transition={{ duration: 0.2 }}
                    >
                      View Project
                    </motion.span>
                    <motion.span 
                      className="ml-2 group-hover:translate-x-1 transition"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-black text-white border-t border-b border-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 hero-title">
            Ready to Transform Your Business?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto font-light">
            Let's build something amazing together. Get in touch with our team today.
          </p>
          <Link href="/contact" className="bg-white text-black px-8 py-4 rounded-none font-semibold hover:bg-gray-200 transition duration-300 inline-block font-mono">
            Start Your Project
          </Link>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="bg-white border-t border-black py-12 relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
        {/* Subtle animated background */}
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
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(0,0,0,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,0,0,0.1) 0%, transparent 50%)',
            backgroundSize: '200px 200px'
          }}
        />

        <motion.div 
          className="max-w-7xl mx-auto px-4 text-center relative z-10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: false }}
        >
          <motion.p 
            className="text-black font-mono text-lg"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            &copy; 2024 Bytivate. All rights reserved.
          </motion.p>
        </motion.div>
      </motion.footer>
    </div>
  )
}
