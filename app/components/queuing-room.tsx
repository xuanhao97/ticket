import { Clock, Ticket, TrendingUp, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "~/components/ui/card"
import { Button } from "~/components/ui/button"
import { Badge } from "~/components/ui/badge"
import { Progress } from "~/components/ui/progress"
import { Separator } from "~/components/ui/separator"
import { cn } from "~/lib/utils"

interface QueuingRoomProps {
  estimatedTime?: string
  remainingTickets?: string
  queuePosition?: number
  totalInQueue?: number
  onBuyTickets: () => void
}

export function QueuingRoom({
  estimatedTime = "00:22:02",
  remainingTickets = "5000+",
  queuePosition = 1250,
  totalInQueue = 5000,
  onBuyTickets,
}: QueuingRoomProps) {
  const progressPercentage = Math.max(
    0,
    Math.min(100, ((totalInQueue - queuePosition) / totalInQueue) * 100)
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
            You're in the Queue
          </h1>
          <p className="text-muted-foreground">
            Please wait your turn. We'll notify you when it's time to purchase.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Queue Status Card */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white">
            <CardContent className="py-8 px-6">
              <div className="flex flex-col items-center gap-6">
                <div className="flex items-center justify-center size-16 rounded-full bg-white/10 backdrop-blur-sm">
                  <Clock className="size-8" />
                </div>

                <div className="text-center space-y-1">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    In Queue
                  </Badge>
                  <p className="text-sm opacity-90">Position: #{queuePosition}</p>
                </div>

                {/* Progress Bar */}
                <div className="w-full space-y-2">
                  <div className="flex items-center justify-between text-xs opacity-80">
                    <span>Queue progress</span>
                    <span>{Math.round(progressPercentage)}%</span>
                  </div>
                  <Progress
                    value={progressPercentage}
                    className="h-2 bg-white/20 [&>div]:bg-white"
                  />
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
                    <div className="flex items-center justify-center mb-2">
                      <Clock className="size-5 opacity-80" />
                    </div>
                    <div className="text-2xl font-bold mb-1 tabular-nums">
                      {estimatedTime}
                    </div>
                    <div className="text-xs opacity-80 font-medium">
                      Est. Waiting Time
                    </div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20">
                    <div className="flex items-center justify-center mb-2">
                      <Ticket className="size-5 opacity-80" />
                    </div>
                    <div className="text-2xl font-bold mb-1">
                      {remainingTickets}
                    </div>
                    <div className="text-xs opacity-80 font-medium">
                      Remaining Tickets
                    </div>
                  </div>
                </div>

                <Button
                  onClick={onBuyTickets}
                  className="bg-white text-orange-600 hover:bg-gray-50 font-semibold w-full py-6 text-base shadow-lg"
                  size="lg"
                >
                  <TrendingUp className="size-4 mr-2" />
                  Buy tickets
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Queue Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>Queue Information</CardTitle>
              <CardDescription>
                Your current status in the queue
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center size-10 rounded-lg bg-muted">
                      <Users className="size-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Your Position</p>
                      <p className="text-xs text-muted-foreground">
                        Out of {totalInQueue.toLocaleString()} people
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-lg font-bold">
                    #{queuePosition.toLocaleString()}
                  </Badge>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Estimated wait</span>
                    <span className="font-semibold">{estimatedTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Tickets available</span>
                    <span className="font-semibold">{remainingTickets}</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <h4 className="text-sm font-semibold">What happens next?</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Wait for your turn in the queue</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>You'll be notified when it's your turn</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    <span>Complete your purchase quickly</span>
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
