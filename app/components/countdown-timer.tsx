import { useEffect, useState } from "react"
import { Clock } from "lucide-react"
import { Card, CardContent } from "~/components/ui/card"
import { Button } from "~/components/ui/button"
import { cn } from "~/lib/utils"

interface CountdownTimerProps {
  targetTime: Date
  onComplete?: () => void
  onEnterQueue?: () => void
  variant?: "waiting" | "sale-starts"
  className?: string
}

export function CountdownTimer({
  targetTime,
  onComplete,
  onEnterQueue,
  variant = "waiting",
  className,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    minutes: number
    seconds: number
  }>({ minutes: 0, seconds: 0 })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const target = new Date(targetTime).getTime()
      const difference = target - now

      if (difference <= 0) {
        setTimeLeft({ minutes: 0, seconds: 0 })
        onComplete?.()
        return
      }

      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeLeft({ minutes, seconds })
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [targetTime, onComplete])

  const formatTime = (value: number) => {
    return value.toString().padStart(2, "0")
  }

  const isWaiting = variant === "waiting"
  const isSaleStarts = variant === "sale-starts"

  return (
    <Card
      className={cn(
        "relative overflow-hidden border-0 shadow-lg",
        isWaiting && "bg-blue-600 text-white",
        isSaleStarts && "bg-orange-500 text-white",
        className
      )}
    >
      {/* Geometric background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-20 h-20 border-2 border-white rounded transform rotate-45"></div>
        <div className="absolute top-10 right-10 w-16 h-16 border-2 border-white transform rotate-12"></div>
        <div className="absolute bottom-10 left-10 w-12 h-12 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 border-2 border-white transform -rotate-45"></div>
      </div>

      <CardContent className="relative flex flex-col items-center justify-center gap-6 py-12 px-8">
        {isSaleStarts && (
          <Clock className="size-12 mb-2" />
        )}
        
        {isWaiting && (
          <div className="text-center">
            <p className="text-lg font-medium mb-4">Sale starts in</p>
            <div className="text-6xl font-bold tracking-wider">
              {formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
            </div>
          </div>
        )}

        {isSaleStarts && (
          <div className="text-center">
            <p className="text-2xl font-semibold">Sale starts now</p>
          </div>
        )}

        <Button
          onClick={onEnterQueue}
          className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-6 text-lg"
          size="lg"
        >
          Enter Queue
        </Button>
      </CardContent>
    </Card>
  )
}
