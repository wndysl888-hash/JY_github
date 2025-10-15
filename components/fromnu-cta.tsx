"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import FromnuModal from "./fromnu-modal"

export default function FromnuCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <section className="py-20 md:py-32 bg-gradient-to-br from-[#7AF3C0] to-[#4DA6FF] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl text-[#1C1C28] mb-6 text-center py-[7px] leading-[3rem] font-semibold">
              🎯 지금 등록하고,
              <br />
              출시 소식을 가장 먼저 받아보세요!
            </h2>
            <p className="text-lg md:text-xl text-[#1C1C28]/70 mb-10 leading-relaxed">
              프롬누의 얼리 액세스 멤버가 되어 특별한 혜택을 누리세요
            </p>
            <Button
              size="lg"
              onClick={() => setIsModalOpen(true)}
              className="bg-[#1C1C28] hover:bg-[#1C1C28]/90 text-white font-semibold text-xl px-14 py-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all"
            >
              ✨ 웨이팅 리스트 등록하기
            </Button>
          </motion.div>
        </div>
      </section>

      <FromnuModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
