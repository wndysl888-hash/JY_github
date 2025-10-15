"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import FromnuModal from "./fromnu-modal"

function GeometricShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  color = "#7AF3C0",
}: {
  className?: string
  delay?: number
  width?: number
  height?: number
  rotate?: number
  color?: string
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -100,
        rotate: rotate - 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: rotate,
      }}
      transition={{
        duration: 2,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
      }}
      className={cn("absolute", className)}
    >
      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{
          width,
          height,
          backgroundColor: color,
          opacity: 0.1,
        }}
        className="rounded-full blur-2xl"
      />
    </motion.div>
  )
}

export default function FromnuHero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.3 + i * 0.15,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  }

  return (
    <>
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#FAFAFA]">
        <div className="absolute inset-0 overflow-hidden">
          <GeometricShape
            delay={0.2}
            width={600}
            height={140}
            rotate={15}
            color="#7AF3C0"
            className="left-[-10%] top-[20%]"
          />
          <GeometricShape
            delay={0.4}
            width={500}
            height={120}
            rotate={-12}
            color="#4DA6FF"
            className="right-[-5%] top-[70%]"
          />
          <GeometricShape
            delay={0.3}
            width={400}
            height={100}
            rotate={8}
            color="#7AF3C0"
            className="left-[10%] bottom-[10%]"
          />
          <GeometricShape
            delay={0.5}
            width={300}
            height={80}
            rotate={-20}
            color="#4DA6FF"
            className="right-[15%] top-[15%]"
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div custom={0} variants={fadeUpVariants} initial="hidden" animate="visible" className="mb-8">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-[#1C1C28] mb-6 leading-tight font-sans">
                AI 프롬프트, 이제 찾지 말고
                <br />
                무료로{" "}
                <span className="bg-gradient-to-r from-[#7AF3C0] to-[#4DA6FF] bg-clip-text text-transparent">
                  '큐레이션'
                </span>{" "}
                하세요.
              </h1>
            </motion.div>

            <motion.div custom={1} variants={fadeUpVariants} initial="hidden" animate="visible">
              <p className="text-lg sm:text-xl md:text-2xl text-[#1C1C28]/60 mb-10 leading-relaxed max-w-2xl mx-auto font-normal">
                세상의 모든 무료 AI 프롬프트를 한눈에.
                <br />
                프롬누(Fromnu)가 곧 찾아옵니다.
              </p>
            </motion.div>

            <motion.div custom={2} variants={fadeUpVariants} initial="hidden" animate="visible">
              <Button
                size="lg"
                onClick={() => setIsModalOpen(true)}
                className="bg-gradient-to-r from-[#7AF3C0] to-[#4DA6FF] hover:opacity-90 text-[#1C1C28] text-xl px-12 py-8 rounded-2xl shadow-lg hover:shadow-xl transition-all mx-4 font-semibold text-popover-foreground"
              >
                🚀 서비스 런칭 알림메일 받기
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <FromnuModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
