'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

interface Product {
  id: number
  name: string
  description: string
  price: number
  imageUrl: string
}

export default function EcommercePortfolio() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<{[key: number]: number}>({})
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    // Mock products - in real app, fetch from API
    const mockProducts: Product[] = [
      { id: 1, name: 'Wireless Headphones', description: 'High-quality wireless headphones', price: 199.99, imageUrl: '/placeholder.jpg' },
      { id: 2, name: 'Smart Watch', description: 'Fitness tracking smartwatch', price: 299.99, imageUrl: '/placeholder.jpg' },
      { id: 3, name: 'Laptop Stand', description: 'Ergonomic laptop stand', price: 49.99, imageUrl: '/placeholder.jpg' },
      { id: 4, name: 'USB-C Hub', description: 'Multi-port USB-C hub', price: 79.99, imageUrl: '/placeholder.jpg' }
    ]
    setProducts(mockProducts)
  }, [])

  const addToCart = (productId: number) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }))
  }

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0)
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
        <motion.div 
          className="absolute top-20 left-10 w-32 h-32 border border-black opacity-5"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-40 right-20 w-24 h-24 border border-black opacity-5"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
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
      <nav className="bg-black border-b border-white relative z-40">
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
                <Link href="/" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">Home</Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/portfolio" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">Portfolio</Link>
              </motion.div>
              <div className="relative">
                <button className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">
                  Cart ({getTotalItems()})
                </button>
              </div>
              <Link href="/contact" className="bg-blue-600 text-white px-4 py-1.5 rounded-none font-semibold hover:bg-blue-700 transition duration-300 font-mono text-sm">
                Request Our Services
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center space-x-4">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white hover:text-gray-300 focus:outline-none transition duration-300"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path fillRule="evenodd" clipRule="evenodd" d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 0 1 1.414 1.414l-4.828 4.829 4.828 4.828z"/>
                  ) : (
                    <path fillRule="evenodd" d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"/>
                  )}
                </svg>
              </button>
              <span className="text-white font-mono">Cart ({getTotalItems()})</span>
            </div>
          </div>

          {/* Mobile Navigation */}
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
      </nav>

      {/* Header */}
      <motion.section 
        className="bg-white border-b border-black text-black py-12 md:py-16 relative overflow-hidden"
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
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-4 hero-title"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: false }}
          >
            Ecommerce Platform Demo
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl text-gray-700 font-light"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: false }}
          >
            A scalable online store built with Next.js and modern web technologies
          </motion.p>
        </div>
      </motion.section>

      {/* Products Grid */}
      <motion.section 
        className="py-12 md:py-16 bg-black relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.1 }}
        viewport={{ once: false }}
      >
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
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12 text-white"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: false }}
          >
            Featured Products
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {products.map((product, index) => (
              <motion.div 
                key={product.id} 
                className="group bg-gradient-to-b from-slate-900 to-black border border-gray-800 rounded-lg overflow-hidden relative"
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
                }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-blue-50/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />

                <motion.div 
                  className="h-40 md:h-48 bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center group-hover:shadow-xl group-hover:shadow-blue-500/20 transition"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-gray-500 text-sm md:text-base">Product Image</span>
                </motion.div>
                
                <div className="p-4 relative z-10">
                  <motion.h3 
                    className="font-semibold text-base md:text-lg mb-2 text-white group-hover:text-blue-400 transition"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {product.name}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-400 text-sm mb-2"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.2 }}
                  >
                    {product.description}
                  </motion.p>
                  <p className="text-xl md:text-2xl font-bold text-blue-400 mb-4">${product.price}</p>
                  
                  <motion.button
                    onClick={() => addToCart(product.id)}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 px-4 rounded hover:shadow-lg hover:shadow-blue-500/50 transition text-sm md:text-base font-semibold relative overflow-hidden group/btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <span className="relative z-10">Add to Cart</span>
                    <motion.div
                      className="absolute inset-0 bg-purple-700"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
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
          >
            Platform Features
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'Scalable Architecture', description: 'Built to handle thousands of concurrent users with optimized database queries and caching.', color: 'blue' },
              { title: 'Secure Payments', description: 'Integrated with Stripe for secure payment processing and PCI compliance.', color: 'purple' },
              { title: 'Real-time Inventory', description: 'Live inventory tracking with automatic updates and low-stock alerts.', color: 'pink' }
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
                  className="text-lg md:text-xl font-semibold mb-4 text-white relative z-10"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    color: 'white',
                    transition: `color 0.3s ease-in-out`
                  }}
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
        className="bg-black border-t border-gray-800 py-12 relative overflow-hidden"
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
            className="text-gray-500"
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