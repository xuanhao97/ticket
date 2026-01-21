import { Hourglass, Ticket, Calendar, MapPin, CheckCircle2, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import { Separator } from "~/components/ui/separator"
import { Alert, AlertDescription } from "~/components/ui/alert"
import { cn } from "~/lib/utils"
import { useEffect, useState } from "react"

interface BookingPageProps {
  onCompleteBooking: () => void
  eventTitle?: string
  eventPriceRange?: string
  eventDate?: string
  eventLocation?: string
  ticketQuantity?: number
  totalPrice?: string
}

export function BookingPage({
  onCompleteBooking,
  eventTitle = "UTMB SOMMET MONDIAL TRAIL 2019 OFFICIAL PROGRAM",
  eventPriceRange = "HKS 688 - 1,288",
  eventDate = "Nov 28 (Mon) - Nov 29 (Sun)",
  eventLocation = "The Theatre at Mediacorp, 9 Chang Wan Rd, Hong Kong Bay",
  ticketQuantity = 2,
  totalPrice = "HKS 1,376",
}: BookingPageProps) {
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds

  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const isUrgent = timeLeft < 60

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
            Complete Your Booking
          </h1>
          <p className="text-muted-foreground">
            It's your turn! Please complete your purchase before time runs out.
          </p>
        </div>

        {/* Urgent Alert */}
        {isUrgent && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="size-4" />
            <AlertDescription>
              Hurry! Only {formatTime(timeLeft)} remaining to complete your booking.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Booking Timer Card */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 via-green-600 to-green-700 text-white">
            <CardContent className="flex flex-col items-center justify-center py-12 px-8">
              <div className={cn(
                "flex items-center justify-center size-20 rounded-full bg-white/20 backdrop-blur-sm mb-4",
                isUrgent && "animate-pulse"
              )}>
                <Hourglass className="size-10" />
              </div>

              <div className="text-center space-y-2">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  Your Turn
                </Badge>
                <CardTitle className="text-2xl font-bold">
                  It's your turn now!
                </CardTitle>
                <p className="text-sm opacity-90 max-w-sm">
                  Please complete your purchase as soon as possible
                </p>
              </div>

              {/* Timer */}
              <div className="mt-6 text-center">
                <p className="text-xs uppercase tracking-wider opacity-80 mb-2">
                  Time remaining
                </p>
                <div className="text-4xl font-bold tabular-nums">
                  {formatTime(timeLeft)}
                </div>
              </div>

              <Button
                onClick={onCompleteBooking}
                className="mt-6 bg-white text-green-600 hover:bg-gray-50 font-semibold px-8 py-6 text-base shadow-lg min-w-[200px]"
                size="lg"
              >
                <CheckCircle2 className="size-4 mr-2" />
                Complete Booking
              </Button>
            </CardContent>
          </Card>

          {/* Booking Details Card */}
          <Card>
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
              <CardDescription>
                Review your order details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Event Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">{eventTitle}</h3>
                  <Badge variant="secondary" className="mt-1">
                    <Ticket className="size-3 mr-1" />
                    {ticketQuantity} {ticketQuantity === 1 ? "ticket" : "tickets"}
                  </Badge>
                </div>

                <Separator />

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center size-10 rounded-lg bg-muted shrink-0">
                      <Calendar className="size-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{eventDate}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center size-10 rounded-lg bg-muted shrink-0">
                      <MapPin className="size-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{eventLocation}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Price Summary */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold">Price Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">
                      {ticketQuantity} × {eventPriceRange.split(" - ")[0]}
                    </span>
                    <span className="font-medium">{totalPrice}</span>
                  </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between text-base font-bold">
                  <span>Total</span>
                  <span className="text-primary">{totalPrice}</span>
                </div>
              </div>

              <Separator />

              {/* Important Notice */}
              <Alert>
                <AlertCircle className="size-4" />
                <AlertDescription className="text-xs">
                  <strong>Important:</strong> You have limited time to complete this booking.
                  If the timer expires, you'll need to re-queue.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
