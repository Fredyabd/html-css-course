'use client'

import { motion, useScroll, useTransform } from 'framer-motion'

export default function FlyingWords() {
  const { scrollYProgress } = useScroll()

  // Transform scroll progress to horizontal movement
  const x1 = useTransform(scrollYProgress, [0, 1], [-100, 2000])
  const x2 = useTransform(scrollYProgress, [0, 1], [-200, 1800])
  const x3 = useTransform(scrollYProgress, [0, 1], [-150, 2200])
  const x4 = useTransform(scrollYProgress, [0, 1], [-300, 1600])
  const x5 = useTransform(scrollYProgress, [0, 1], [-250, 1900])

  const words = [
    { text: "INNOVATION", x: x1, y: 100, size: "text-6xl md:text-8xl", delay: 0 },
    { text: "CREATIVITY", x: x2, y: 200, size: "text-5xl md:text-7xl", delay: 0.1 },
    { text: "TECHNOLOGY", x: x3, y: 300, size: "text-4xl md:text-6xl", delay: 0.2 },
    { text: "DESIGN", x: x4, y: 400, size: "text-5xl md:text-7xl", delay: 0.3 },
    { text: "EXCELLENCE", x: x5, y: 500, size: "text-6xl md:text-8xl", delay: 0.4 }
  ]

  return (
    <div className="flex items-center justify-center h-full">
      <div className="relative w-full max-w-7xl mx-auto px-4">
        {words.map((word, index) => (
          <motion.div
            key={index}
            className={`absolute font-black text-gray-800 opacity-20 ${word.size} font-mono tracking-wider`}
            style={{
              x: word.x,
              y: word.y,
              zIndex: index + 1
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.3 }}
            transition={{
              duration: 0.8,
              delay: word.delay,
              ease: "easeInOut"
            }}
            viewport={{ once: true }}
          >
            {word.text}
          </motion.div>
        ))}

        {/* Central static element */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <motion.h2
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 font-mono"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Where Ideas Take Flight
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true }}
            >
              Transforming concepts into digital reality with cutting-edge technology and creative vision.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}