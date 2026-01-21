import type { Route } from "./+types/booking"
import { BookingPage } from "~/components/booking-page"
import { useNavigate } from "react-router"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Booking - Queue Management" },
    { name: "description", content: "Complete your booking" },
  ]
}

export default function Booking() {
  const navigate = useNavigate()

  const handleCompleteBooking = () => {
    // Mock: Navigate back to home or show success
    alert("Booking completed successfully!")
    navigate("/")
  }

  return (
    <BookingPage
      onCompleteBooking={handleCompleteBooking}
    />
  )
}
