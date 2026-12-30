import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

interface AnimatedSectionHeaderProps {
  children: React.ReactNode
  className?: string
}

export const AnimatedSectionHeader: React.FC<AnimatedSectionHeaderProps> = ({
  children,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null)

  // Smooth scroll-linked entrance keeping headers clearly visible as they lead cards below
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 72%']
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001
  })

  // Crisp subtle vertical settle; opacity starts slightly visible so titles never lag behind cards
  const y = useTransform(smoothProgress, [0, 1], [24, 0])
  const opacity = useTransform(smoothProgress, [0, 0.6], [0.25, 1])

  return (
    <motion.div ref={ref} style={{ y, opacity }} className={className}>
      {children}
    </motion.div>
  )
}

export default AnimatedSectionHeader
