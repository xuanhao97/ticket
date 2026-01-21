import type { Route } from "./+types/queuing"
import { QueuingRoom } from "~/components/queuing-room"
import { useNavigate } from "react-router"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Queuing - Queue Management" },
    { name: "description", content: "You're in the queue" },
  ]
}

export default function Queuing() {
  const navigate = useNavigate()

  const handleBuyTickets = () => {
    navigate("/booking")
  }

  return (
    <QueuingRoom
      onBuyTickets={handleBuyTickets}
    />
  )
}
