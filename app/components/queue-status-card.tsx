import { Clock, Hourglass, Ticket } from "lucide-react"
import { Card, CardContent } from "~/components/ui/card"
import { Button } from "~/components/ui/button"
import { cn } from "~/lib/utils"

interface QueueStatusCardProps {
  variant: "waiting" | "your-turn"
  estimatedTime?: string
  remainingTickets?: string
  onBuyTickets?: () => void
  className?: string
}

export function QueueStatusCard({
  variant,
  estimatedTime,
  remainingTickets,
  onBuyTickets,
  className,
}: QueueStatusCardProps) {
  const isWaiting = variant === "waiting"
  const isYourTurn = variant === "your-turn"

  return (
    <Card
      className={cn(
        "relative overflow-hidden border-0 shadow-lg",
        isWaiting && "bg-orange-500 text-white",
        isYourTurn && "bg-green-600 text-white",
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

      <CardContent className="relative py-8 px-6">
        {isWaiting && (
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between gap-6">
              <div className="flex-1 text-center">
                <div className="text-3xl font-bold mb-2">
                  {estimatedTime || "00:22:02"}
                </div>
                <div className="text-sm font-medium opacity-90">
                  Est. Waiting Time
                </div>
              </div>
              <div className="flex-1 text-center">
                <div className="text-3xl font-bold mb-2">
                  {remainingTickets || "5000+"}
                </div>
                <div className="text-sm font-medium opacity-90">
                  Remaining Tickets
                </div>
              </div>
            </div>
            <Button
              onClick={onBuyTickets}
              className="bg-white text-orange-600 hover:bg-gray-100 font-semibold w-full py-6 text-lg"
              size="lg"
            >
              Buy tickets
            </Button>
          </div>
        )}

        {isYourTurn && (
          <div className="flex flex-col items-center gap-6 text-center">
            <Hourglass className="size-12" />
            <div>
              <p className="text-2xl font-semibold mb-2">
                It is your turn now!
              </p>
              <p className="text-sm opacity-90">
                Please complete purchase as soon as possible
              </p>
            </div>
            <Button
              onClick={onBuyTickets}
              className="bg-white text-green-600 hover:bg-gray-100 font-semibold px-8 py-6 text-lg"
              size="lg"
            >
              Buy Tickets
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
