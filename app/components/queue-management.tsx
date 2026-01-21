import { useState } from "react"
import { CountdownTimer } from "./countdown-timer"
import { EventDetailsCard } from "./event-details-card"
import { QueueStatusCard } from "./queue-status-card"

type QueueState = "waiting" | "queuing" | "your-turn"

interface QueueManagementProps {
  eventStartTime: Date
  eventTitle?: string
  eventPriceRange?: string
  eventDate?: string
  eventLocation?: string
  eventDescription?: string
  eventImageUrl?: string
}

export function QueueManagement({
  eventStartTime,
  eventTitle = "UTMB SOMMET MONDIAL TRAIL 2019 OFFICIAL PROGRAM",
  eventPriceRange = "HKS 688 - 1,288",
  eventDate = "Nov 28 (Mon) - Nov 29 (Sun)",
  eventLocation = "Location: The Theatre at Mediacorp 9 Chang Wan Rd, Hong Kong Bay",
  eventDescription,
  eventImageUrl,
}: QueueManagementProps) {
  const [queueState, setQueueState] = useState<QueueState>("waiting")
  const [estimatedTime, setEstimatedTime] = useState("00:22:02")
  const [remainingTickets, setRemainingTickets] = useState("5000+")

  const handleEnterQueue = () => {
    const now = new Date()
    if (now >= eventStartTime) {
      setQueueState("queuing")
    } else {
      // If before event start, stay in waiting
      setQueueState("waiting")
    }
  }

  const handleSaleStarts = () => {
    setQueueState("queuing")
  }

  const handleBuyTickets = () => {
    // Simulate getting turn
    if (queueState === "queuing") {
      setQueueState("your-turn")
    } else if (queueState === "your-turn") {
      // Navigate to booking page
      console.log("Navigate to booking page")
    }
  }

  const now = new Date()
  const isBeforeEventStart = now < eventStartTime

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-orange-600 mb-2">
                Queue Management
              </h1>
              <p className="text-lg text-gray-700">
                For events expect to have{" "}
                <span className="bg-yellow-200 px-2 py-1 rounded">
                  large traffic
                </span>
              </p>
            </div>
            <div className="bg-orange-600 text-white px-6 py-4 rounded-lg">
              <div className="text-sm font-medium mb-1">Tech Capability</div>
              <div className="text-3xl font-bold">10,000,000 per minute</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Waiting Page / Event Details */}
          <div className="space-y-6">
            {isBeforeEventStart ? (
              <CountdownTimer
                targetTime={eventStartTime}
                onComplete={handleSaleStarts}
                onEnterQueue={handleEnterQueue}
                variant="waiting"
              />
            ) : queueState === "waiting" ? (
              <CountdownTimer
                targetTime={eventStartTime}
                onEnterQueue={handleEnterQueue}
                variant="sale-starts"
              />
            ) : null}

            <EventDetailsCard
              title={eventTitle}
              priceRange={eventPriceRange}
              date={eventDate}
              location={eventLocation}
              description={eventDescription}
              imageUrl={eventImageUrl}
            />
          </div>

          {/* Right Column - Queue Status */}
          <div className="space-y-6">
            {queueState === "queuing" && (
              <QueueStatusCard
                variant="waiting"
                estimatedTime={estimatedTime}
                remainingTickets={remainingTickets}
                onBuyTickets={handleBuyTickets}
              />
            )}

            {queueState === "your-turn" && (
              <QueueStatusCard
                variant="your-turn"
                onBuyTickets={handleBuyTickets}
              />
            )}

            {/* Description sidebar */}
            <div className="bg-white border rounded-lg p-6 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Waiting Page</h3>
                <p className="text-sm text-gray-600">
                  Before event start time, customers who enter the event page
                  will be redirected to queueing page.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Queuing Room</h3>
                <p className="text-sm text-gray-600">
                  Customer will see different layouts at the timer section in
                  different status and able to purchase ticket once it is their
                  turn.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Booking</h3>
                <p className="text-sm text-gray-600">
                  Customer will be prompted to complete booking before the timer
                  ends. If not, they will be prompted to re-queue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
