import { useEffect, useState } from "react"
import { Timer, Calendar, MapPin, Ticket, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import { Separator } from "~/components/ui/separator"
import { cn } from "~/lib/utils"

interface WaitingPageProps {
  eventStartTime: Date | null
  onEnterQueue: () => void
  eventTitle?: string
  eventPriceRange?: string
  eventDate?: string
  eventLocation?: string
}

export function WaitingPage({
  eventStartTime,
  onEnterQueue,
  eventTitle = "UTMB SOMMET MONDIAL TRAIL 2019 OFFICIAL PROGRAM",
  eventPriceRange = "HKS 688 - 1,288",
  eventDate = "Nov 28 (Mon) - Nov 29 (Sun)",
  eventLocation = "The Theatre at Mediacorp, 9 Chang Wan Rd, Hong Kong Bay",
}: WaitingPageProps) {
  const [timeLeft, setTimeLeft] = useState<{
    minutes: number
    seconds: number
  }>({ minutes: 0, seconds: 0 })
  const [canEnter, setCanEnter] = useState(false)

  useEffect(() => {
    // If no event start time, don't run countdown
    if (!eventStartTime) {
      setCanEnter(false)
      return
    }

    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const target = new Date(eventStartTime!).getTime()
      const difference = target - now

      if (difference <= 0) {
        setTimeLeft({ minutes: 0, seconds: 0 })
        setCanEnter(true)
        return
      }

      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((difference % (1000 * 60)) / 1000)

      setTimeLeft({ minutes, seconds })
      setCanEnter(false)
    }

    // Check initial state based on real time
    const now = new Date().getTime()
    const target = new Date(eventStartTime).getTime()
    if (target <= now) {
      setCanEnter(true)
      setTimeLeft({ minutes: 0, seconds: 0 })
    } else {
      calculateTimeLeft()
    }

    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [eventStartTime])

  const formatTime = (value: number) => {
    return value.toString().padStart(2, "0")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
            Event Queue
          </h1>
          <p className="text-muted-foreground">
            Get ready! The sale will start soon
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Countdown Timer Card */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 text-white">
            <CardContent className="flex flex-col items-center justify-center py-12 px-8">
              <div className="flex items-center justify-center size-16 rounded-full bg-white/10 backdrop-blur-sm mb-4">
                <Timer className="size-8" />
              </div>
              
              {!eventStartTime ? (
                <div className="text-center space-y-4">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    No Information
                  </Badge>
                  <p className="text-xl font-semibold">Chưa có thông tin mở bán</p>
                  <p className="text-sm opacity-90 max-w-sm">
                    Vui lòng quay lại sau để biết thời gian mở bán chính xác
                  </p>
                </div>
              ) : canEnter ? (
                <div className="text-center space-y-4">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    Sale Active
                  </Badge>
                  <p className="text-2xl font-semibold">Sale starts now!</p>
                </div>
              ) : (
                <div className="text-center space-y-3">
                  <p className="text-sm font-medium uppercase tracking-wider opacity-90">
                    Sale starts in
                  </p>
                  <div className="flex items-baseline justify-center gap-2">
                    <div className="text-6xl font-bold tracking-tight tabular-nums">
                      {formatTime(timeLeft.minutes)}
                    </div>
                    <span className="text-4xl font-bold opacity-70">:</span>
                    <div className="text-6xl font-bold tracking-tight tabular-nums">
                      {formatTime(timeLeft.seconds)}
                    </div>
                  </div>
                </div>
              )}

              <Button
                onClick={onEnterQueue}
                disabled={!canEnter || !eventStartTime}
                className="mt-6 bg-white text-blue-600 hover:bg-gray-50 font-semibold px-8 py-6 text-base shadow-lg min-w-[200px] disabled:opacity-50 disabled:cursor-not-allowed"
                size="lg"
              >
                Enter Queue
                <ArrowRight className="size-4 ml-2" />
              </Button>
            </CardContent>
          </Card>

          {/* Event Details Card */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <CardTitle className="text-xl font-bold leading-tight">
                  {eventTitle}
                </CardTitle>
                <Badge variant="secondary" className="shrink-0">
                  <Ticket className="size-3 mr-1" />
                  Tickets
                </Badge>
              </div>
              <CardDescription className="text-lg font-semibold text-orange-600">
                {eventPriceRange}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center size-10 rounded-lg bg-muted shrink-0">
                    <Calendar className="size-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{eventDate}</p>
                  </div>
                </div>

                <Separator />

                <div className="flex items-start gap-3">
                  <div className="flex items-center justify-center size-10 rounded-lg bg-muted shrink-0">
                    <MapPin className="size-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{eventLocation}</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Event highlights</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Break out to Alcatraz Island</li>
                  <li>• Get up close to an icon at the Golden Gate Bridge</li>
                  <li>• Experience the official UTMB trail program</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
