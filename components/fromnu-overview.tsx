"use client"

import { motion } from "framer-motion"
import { Clock, Lightbulb, Globe } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "시간 절약",
    description: "모든 프롬프트를 한 곳에서",
  },
  {
    icon: Lightbulb,
    title: "창의성 향상",
    description: "전문가가 큐레이션한 프롬프트",
  },
  {
    icon: Globe,
    title: "모두를 위한 서비스",
    description: "AI 커뮤니티에 참여하세요",
  },
]

export default function FromnuOverview() {
  return (
    <section className="py-20 md:py-32 bg-sky-50">
      <div className="container mx-auto px-4 md:px-6 text-card-foreground">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-[#1C1C28] mb-4"
          >
            무료 프롬프트의 도서관. 누구나 AI를 더 쉽게
          </motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl bg-white hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7AF3C0] to-[#4DA6FF] flex items-center justify-center mb-6">
                <feature.icon className="w-8 h-8 text-[#1C1C28]" />
              </div>
              <h3 className="text-xl font-bold text-[#1C1C28] mb-3">{feature.title}</h3>
              <p className="text-[#1C1C28]/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
