"use client"

import { motion } from "framer-motion"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

const samplePrompts = [
  {
    id: 1,
    title: "창의적인 글쓰기",
    prompt: "당신은 창의적인 작가입니다. 독자들의 마음을 사로잡는 매력적인 스토리를 작성해주세요. 캐릭터의 감정과 상황을 생생하게 묘사하고, 독자가 몰입할 수 있는 흥미진진한 전개를 만들어주세요.",
    category: "글쓰기",
    likes: 42,
    type: "text"
  },
  {
    id: 2,
    title: "마케팅 카피",
    prompt: "당신은 경험 많은 마케팅 전문가입니다. 제품의 핵심 가치를 강조하면서도 고객의 니즈에 맞는 설득력 있는 마케팅 카피를 작성해주세요. 감정적 어필과 논리적 근거를 균형있게 활용해주세요.",
    category: "마케팅",
    likes: 28,
    type: "text"
  },
  {
    id: 3,
    title: "코딩 도우미",
    prompt: "당신은 친절한 프로그래밍 멘토입니다. 초보자도 이해할 수 있도록 코드를 단계별로 설명해주세요. 각 코드의 역할과 작동 원리를 명확하게 설명하고, 실무에서 활용할 수 있는 팁도 함께 제공해주세요.",
    category: "개발",
    likes: 67,
    type: "text"
  },
  {
    id: 4,
    title: "AI 아트 생성",
    prompt: "A majestic mountain landscape at sunset, with golden light reflecting off a crystal-clear lake, surrounded by ancient pine trees, photorealistic, high resolution, cinematic lighting, 8K quality",
    category: "이미지 생성",
    likes: 89,
    type: "image",
    generatedImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 5,
    title: "캐릭터 디자인",
    prompt: "A cute cartoon robot character with big round eyes, metallic blue body, friendly smile, standing in a futuristic city background, digital art style, vibrant colors, detailed illustration",
    category: "이미지 생성",
    likes: 156,
    type: "image",
    generatedImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 6,
    title: "제품 사진",
    prompt: "Professional product photography of a modern smartphone, clean white background, soft studio lighting, minimalist style, high-end commercial photography, sharp focus, premium quality",
    category: "이미지 생성",
    likes: 73,
    type: "image",
    generatedImage: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&crop=center"
  }
]

export default function FromnuPromptDemo() {
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const handleCopy = async (prompt: string, id: number) => {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('복사 실패:', err)
    }
  }

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-[#1C1C28] mb-4"
          >
            프롬프트를 쉽게 복사하세요
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-[#1C1C28]/60 max-w-2xl mx-auto"
          >
            전문가들이 큐레이션한 고품질 프롬프트를 원클릭으로 복사하고 바로 사용해보세요
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {samplePrompts.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-[#4DA6FF]/30"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                        item.category === "이미지 생성" 
                          ? "bg-[#7AF3C0]/20 text-[#059669]" 
                          : "bg-[#4DA6FF]/10 text-[#4DA6FF]"
                      }`}>
                        {item.category}
                      </span>
                      <span className="text-sm text-gray-500">❤️ {item.likes}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1C1C28] mb-3">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => handleCopy(item.prompt, item.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#4DA6FF] text-white rounded-lg hover:bg-[#4DA6FF]/90 transition-colors duration-200 text-sm font-medium"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-4 h-4" />
                        복사됨
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        복사
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-[#4DA6FF]">
                  <p className="text-[#1C1C28]/80 leading-relaxed text-sm mb-4">
                    {item.prompt}
                  </p>
                  {item.type === "image" && item.generatedImage && (
                    <div className="mt-4">
                      <p className="text-xs text-gray-500 mb-2">생성 결과물:</p>
                      <div className="relative group">
                        <img 
                          src={item.generatedImage} 
                          alt={`${item.title} 생성 결과`}
                          className="w-full h-48 object-cover rounded-lg border border-gray-200 group-hover:shadow-md transition-shadow duration-200"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 rounded-lg flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full transition-opacity duration-200">
                            AI 생성 이미지
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#1C1C28]/60 text-sm">
            💡 실제로 복사 버튼을 클릭해보세요! 클립보드에 프롬프트가 복사됩니다.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
