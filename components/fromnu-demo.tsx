"use client"

import { motion } from "framer-motion"
import { Search, Copy, Sparkles } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "1. 프롬프트 검색",
    description: "원하는 AI 프롬프트를 빠르게 찾아보세요",
  },
  {
    icon: Copy,
    title: "2. 원클릭 복사",
    description: "마음에 드는 프롬프트를 클릭 한 번으로 복사",
  },
  {
    icon: Sparkles,
    title: "3. AI 활용",
    description: "ChatGPT, Midjourney 등에서 바로 사용",
  },
]

export default function FromnuDemo() {
  return (
    <section className="py-20 md:py-32 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C28] mb-4">이렇게 간단하게 사용하세요</h2>
          <p className="text-lg text-[#1C1C28]/60 max-w-2xl mx-auto mb-4">3단계만 거치면 누구나 AI 프롬프트 전문가가 될 수 있어요</p>
          <p className="text-[#1C1C28]/50 text-sm">*본 데모는 시각적 목업이며, 실제 기능은 출시 후 제공됩니다.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-shadow border border-[#1C1C28]/5">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#7AF3C0]/20 to-[#4DA6FF]/20 flex items-center justify-center mb-6">
                  <step.icon className="w-7 h-7 text-[#4DA6FF]" />
                </div>
                <h3 className="text-xl font-bold text-[#1C1C28] mb-3">{step.title}</h3>
                <p className="text-[#1C1C28]/60 leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#7AF3C0] to-[#4DA6FF]" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
