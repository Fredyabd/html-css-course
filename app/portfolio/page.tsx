'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const projects = [
    {
      id: 'ecommerce',
      title: 'Ecommerce Platform',
      description: 'A complete online shopping solution with product management, cart functionality, and secure checkout.',
      tech: ['Next.js', 'Prisma', 'Stripe'],
      link: '/portfolio/ecommerce'
    },
    {
      id: 'voting',
      title: 'Voting System',
      description: 'Scalable voting platform for polls and elections with real-time results and user authentication.',
      tech: ['Next.js', 'Prisma', 'WebSocket'],
      link: '/portfolio/voting'
    },
    {
      id: 'corporate',
      title: 'Corporate Website',
      description: 'Professional business website with CMS integration and responsive design.',
      tech: ['Next.js', 'Sanity CMS', 'Tailwind'],
      link: '/portfolio/corporate'
    },
    {
      id: 'dashboard',
      title: 'Analytics Dashboard',
      description: 'Real-time data visualization dashboard for business intelligence.',
      tech: ['Next.js', 'Chart.js', 'API Integration'],
      link: '/portfolio/dashboard'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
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
        
        .mono-font {
          font-family: 'Space Mono', monospace;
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
              <Link href="/" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">Home</Link>
              <Link href="/portfolio" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">Portfolio</Link>
              <Link href="/about" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">About</Link>
              <Link href="/contact" className="text-white hover:text-gray-300 transition duration-300 text-sm font-medium font-mono">Contact</Link>
              <Link href="/contact" className="bg-blue-600 text-white px-4 py-1.5 rounded-none font-semibold hover:bg-blue-700 transition duration-300 font-mono text-sm">
                Request Our Services
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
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
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black border-t border-white">
                <Link href="/" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Home</Link>
                <Link href="/portfolio" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Portfolio</Link>
                <Link href="/about" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">About</Link>
                <Link href="/contact" className="block px-3 py-2 text-white hover:text-gray-300 transition duration-300 rounded font-mono">Contact</Link>
                <Link href="/contact" className="block px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 transition duration-300 rounded font-mono font-semibold text-sm">
                  Request Our Services
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Portfolio Header */}
      <section className="bg-white border-b border-black py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-black hero-title">Our Portfolio</h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto font-light">
            Explore our diverse range of digital solutions, from ecommerce platforms to interactive applications.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-32 bg-black border-t border-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group bg-white text-black rounded-none overflow-hidden border border-black hover:border-white transition duration-300 transform hover:scale-105">
                <div className="h-48 md:h-56 bg-gray-300 flex items-center justify-center relative overflow-hidden group-hover:bg-gray-400 transition">
                  <span className="text-black text-2xl md:text-3xl font-bold text-center px-4 group-hover:scale-110 transition duration-300 font-mono">{project.title}</span>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-xl md:text-2xl font-bold mb-3 text-black">{project.title}</h3>
                  <p className="text-gray-700 group-hover:text-gray-900 transition mb-4 font-light">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span key={tech} className="bg-black text-white px-3 py-1 rounded-none text-sm font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link href={project.link} className="text-black font-mono font-bold inline-flex items-center group-hover:underline">
                    View Project <span className="ml-2 group-hover:translate-x-1 transition">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-black py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-500">&copy; 2024 Bytivate. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}