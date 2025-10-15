"use client"

import { motion } from "framer-motion"
import { Search, Copy, Gem, Sparkles } from "lucide-react"

const features = [
  {
    icon: Search,
    title: "스마트 검색",
    description: "AI 기반 검색으로 원하는 프롬프트를 정확하게 찾아드립니다",
  },
  {
    icon: Copy,
    title: "원클릭 복사",
    description: "복잡한 과정 없이 클릭 한 번으로 프롬프트를 복사하세요",
  },
  {
    icon: Gem,
    title: "전문가 큐레이션",
    description: "검증된 전문가들이 엄선한 고품질 프롬프트만 제공합니다",
  },
  {
    icon: Sparkles,
    title: "개인화 추천",
    description: "AI가 당신의 사용 패턴을 학습해 맞춤 프롬프트를 추천합니다 (출시 예정)",
  },
]

export default function FromnuFeatures() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C28] mb-4">프롬누에서는 이렇게 달라요</h2>
          <p className="text-lg text-[#1C1C28]/60 max-w-2xl mx-auto">다른 프롬프트 사이트와는 차원이 다른 혁신적인 기능들을 만나보세요</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#FAFAFA] p-8 rounded-2xl hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7AF3C0] to-[#4DA6FF] flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-[#1C1C28]" />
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
