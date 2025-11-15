'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Calendar } from 'lucide-react'

export function FloatingRegisterButton() {
  return (
    <div className="fixed bottom-8 left-8 z-40 animate-bounce">
      <Link href="/camps">
        <Button
          size="lg"
          className="rounded-full shadow-lg bg-gradient-to-r from-secondary to-primary hover:opacity-90 text-white font-bold px-8 py-6 text-lg"
        >
          <Calendar className="ml-2 h-5 w-5" />
          سجّل في المخيمات
        </Button>
      </Link>
    </div>
  )
}
