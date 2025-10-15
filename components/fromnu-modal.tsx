"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface FromnuModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function FromnuModal({ isOpen, onClose }: FromnuModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitted(true)
    setIsLoading(false)

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setName("")
      setEmail("")
      onClose()
    }, 3000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white rounded-3xl border-none shadow-2xl">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-[#1C1C28] text-center mb-2">
                웨이팅 리스트 등록
              </DialogTitle>
              <p className="text-[#1C1C28]/60 text-center text-sm">프롬누의 출시 소식을 가장 먼저 받아보세요</p>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#1C1C28] font-medium">
                  이름
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="홍길동"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="rounded-xl border-[#1C1C28]/10 focus:border-[#7AF3C0] focus:ring-[#7AF3C0]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[#1C1C28] font-medium">
                  이메일
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="hello@fromnu.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="rounded-xl border-[#1C1C28]/10 focus:border-[#7AF3C0] focus:ring-[#7AF3C0]"
                />
              </div>
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#7AF3C0] to-[#4DA6FF] hover:opacity-90 text-[#1C1C28] font-semibold py-6 rounded-xl"
              >
                {isLoading ? "등록 중..." : "등록하기"}
              </Button>
            </form>
          </>
        ) : (
          <div className="py-12 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold text-[#1C1C28] mb-3">웨이팅 리스트 등록 완료!</h3>
            <p className="text-[#1C1C28]/60">출시되면 가장 먼저 알려드릴게요.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
