"use server"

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

export async function getThreadPrompts(): Promise<ThreadPrompt[]> {
  try {
    // TODO: 실제 Thread API 연동
    // Thread API는 현재 공식 API가 제한적이므로, 
    // 실제 구현 시에는 Threads API 또는 웹 스크래핑을 사용해야 합니다
    
    // 현재는 목업 데이터를 반환
    // 실제 구현 예시:
    // const response = await fetch('https://threads-api.com/popular-prompts', {
    //   headers: {
    //     'Authorization': `Bearer ${process.env.THREAD_API_KEY}`,
    //     'Content-Type': 'application/json'
    //   }
    // })
    // const data = await response.json()
    // return data.prompts

    const mockPrompts: ThreadPrompt[] = [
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

    // 실제 API 호출 시뮬레이션 (1초 지연)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return mockPrompts
  } catch (error) {
    console.error('Thread 프롬프트 가져오기 실패:', error)
    throw new Error('Thread 프롬프트를 가져오는데 실패했습니다.')
  }
}

// Thread API 연동을 위한 헬퍼 함수들
export async function searchThreadPrompts(query: string): Promise<ThreadPrompt[]> {
  try {
    // TODO: Thread API 검색 기능 구현
    // const response = await fetch(`https://threads-api.com/search?q=${encodeURIComponent(query)}`, {
    //   headers: {
    //     'Authorization': `Bearer ${process.env.THREAD_API_KEY}`,
    //     'Content-Type': 'application/json'
    //   }
    // })
    // const data = await response.json()
    // return data.results

    // 현재는 목업 데이터 반환
    const allPrompts = await getThreadPrompts()
    return allPrompts.filter(prompt => 
      prompt.title.toLowerCase().includes(query.toLowerCase()) ||
      prompt.content.toLowerCase().includes(query.toLowerCase()) ||
      prompt.category.toLowerCase().includes(query.toLowerCase())
    )
  } catch (error) {
    console.error('Thread 프롬프트 검색 실패:', error)
    throw new Error('Thread 프롬프트 검색에 실패했습니다.')
  }
}

export async function getThreadPromptById(id: string): Promise<ThreadPrompt | null> {
  try {
    // TODO: 특정 Thread 포스트 가져오기 구현
    // const response = await fetch(`https://threads-api.com/posts/${id}`, {
    //   headers: {
    //     'Authorization': `Bearer ${process.env.THREAD_API_KEY}`,
    //     'Content-Type': 'application/json'
    //   }
    // })
    // const data = await response.json()
    // return data.post

    // 현재는 목업 데이터에서 찾기
    const allPrompts = await getThreadPrompts()
    return allPrompts.find(prompt => prompt.id === id) || null
  } catch (error) {
    console.error('Thread 프롬프트 가져오기 실패:', error)
    throw new Error('Thread 프롬프트를 가져오는데 실패했습니다.')
  }
}
