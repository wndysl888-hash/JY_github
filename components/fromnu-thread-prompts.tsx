"use client"

import { motion } from "framer-motion"
import { Copy, Check, ExternalLink, TrendingUp } from "lucide-react"
import { useState, useEffect } from "react"

interface ThreadPrompt {
  id: string
  title: string
  content: string
  author: string
  likes: number
  category: string
  threadUrl: string
  createdAt: string
}

export default function FromnuThreadPrompts() {
  const [prompts, setPrompts] = useState<ThreadPrompt[]>([])
  const [loading, setLoading] = useState(true)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // 실제 Thread API 연동을 위한 함수 (현재는 목업 데이터)
  const fetchThreadPrompts = async () => {
    setLoading(true)
    try {
      // TODO: 실제 Thread API 호출로 교체
      // const response = await fetch('/api/thread-prompts')
      // const data = await response.json()
      
      // 목업 데이터 (실제 구현 시 제거)
      const mockData: ThreadPrompt[] = [
        {
          id: "1",
          title: "ChatGPT로 창의적인 소설 쓰기",
          content: "당신은 베스트셀러 작가입니다. 독자들의 마음을 사로잡는 감동적인 스토리를 작성해주세요. 캐릭터의 내면 심리를 깊이 있게 묘사하고, 독자가 몰입할 수 있는 생생한 장면을 만들어주세요. 감정의 기복과 긴장감을 조절하여 완성도 높은 작품을 완성해주세요.",
          author: "CreativeWriter",
          likes: 1247,
          category: "글쓰기",
          threadUrl: "https://threads.net/@creativewriter/post/123",
          createdAt: "2024-01-15"
        },
        {
          id: "2", 
          title: "AI로 마케팅 카피 제작하기",
          content: "당신은 10년 경력의 마케팅 전문가입니다. 타겟 고객의 니즈를 정확히 파악하고, 제품의 핵심 가치를 강조하는 설득력 있는 마케팅 카피를 작성해주세요. 감정적 어필과 논리적 근거를 균형있게 활용하여 고객의 행동을 유도할 수 있는 카피를 만들어주세요.",
          author: "MarketingPro",
          likes: 892,
          category: "마케팅",
          threadUrl: "https://threads.net/@marketingpro/post/456",
          createdAt: "2024-01-14"
        },
        {
          id: "3",
          title: "프로그래밍 학습 도우미",
          content: "당신은 친절하고 경험 많은 프로그래밍 멘토입니다. 초보자도 쉽게 이해할 수 있도록 복잡한 개념을 단계별로 설명해주세요. 실제 코드 예제와 함께 각 코드의 역할과 작동 원리를 명확하게 설명하고, 실무에서 바로 활용할 수 있는 실용적인 팁도 함께 제공해주세요.",
          author: "CodeMentor",
          likes: 1563,
          category: "개발",
          threadUrl: "https://threads.net/@codementor/post/789",
          createdAt: "2024-01-13"
        },
        {
          id: "4",
          title: "AI 이미지 생성 마스터",
          content: "A stunning photorealistic portrait of a wise elderly person with kind eyes, sitting in a cozy library surrounded by ancient books, warm golden hour lighting, detailed facial features, high resolution, professional photography style, 8K quality, cinematic composition",
          author: "AIArtist",
          likes: 2105,
          category: "이미지 생성",
          threadUrl: "https://threads.net/@aiartist/post/101",
          createdAt: "2024-01-12"
        },
        {
          id: "5",
          title: "비즈니스 전략 수립",
          content: "당신은 성공한 CEO이자 비즈니스 전략가입니다. 주어진 상황과 목표를 바탕으로 체계적이고 실행 가능한 비즈니스 전략을 수립해주세요. 시장 분석, 경쟁사 분석, SWOT 분석을 포함하여 구체적인 실행 계획과 예상 결과를 제시해주세요.",
          author: "BusinessGuru",
          likes: 743,
          category: "비즈니스",
          threadUrl: "https://threads.net/@businessguru/post/202",
          createdAt: "2024-01-11"
        },
        {
          id: "6",
          title: "창의적 디자인 아이디어",
          content: "A minimalist modern logo design for a tech startup, incorporating geometric shapes and clean typography, using a vibrant color palette of electric blue and neon green, vector style, scalable design, professional and innovative appearance",
          author: "DesignMaster",
          likes: 1189,
          category: "디자인",
          threadUrl: "https://threads.net/@designmaster/post/303",
          createdAt: "2024-01-10"
        }
      ]
      
      setPrompts(mockData)
    } catch (error) {
      console.error('Thread 프롬프트 가져오기 실패:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchThreadPrompts()
  }, [])

  const handleCopy = async (content: string, id: string) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('복사 실패:', err)
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "글쓰기": "bg-blue-100 text-blue-700",
      "마케팅": "bg-purple-100 text-purple-700", 
      "개발": "bg-green-100 text-green-700",
      "이미지 생성": "bg-pink-100 text-pink-700",
      "비즈니스": "bg-orange-100 text-orange-700",
      "디자인": "bg-indigo-100 text-indigo-700"
    }
    return colors[category] || "bg-gray-100 text-gray-700"
  }

  if (loading) {
    return (
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4DA6FF] mx-auto"></div>
            <p className="mt-4 text-gray-600">Thread에서 인기 프롬프트를 가져오는 중...</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <TrendingUp className="w-8 h-8 text-[#4DA6FF]" />
            <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C28]">
              Thread 인기 프롬프트
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-[#1C1C28]/60 max-w-2xl mx-auto"
          >
            Thread 커뮤니티에서 가장 인기 있는 프롬프트들을 실시간으로 가져왔습니다
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prompts.map((prompt, index) => (
              <motion.div
                key={prompt.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-[#4DA6FF]/30"
              >
                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getCategoryColor(prompt.category)}`}>
                      {prompt.category}
                    </span>
                    <span className="text-sm text-gray-500">❤️ {prompt.likes.toLocaleString()}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C28] mb-3">
                    {prompt.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <span>by @{prompt.author}</span>
                    <span>•</span>
                    <span>{prompt.createdAt}</span>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-[#4DA6FF] mb-4">
                  <p className="text-[#1C1C28]/80 leading-relaxed text-sm">
                    {prompt.content.length > 150 
                      ? `${prompt.content.substring(0, 150)}...` 
                      : prompt.content
                    }
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => handleCopy(prompt.content, prompt.id)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[#4DA6FF] text-white rounded-lg hover:bg-[#4DA6FF]/90 transition-colors duration-200 text-sm font-medium"
                  >
                    {copiedId === prompt.id ? (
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
                  <a
                    href={prompt.threadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Thread 보기
                  </a>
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
            🔄 실시간으로 Thread에서 인기 프롬프트를 가져옵니다
          </p>
        </motion.div>
      </div>
    </section>
  )
}
