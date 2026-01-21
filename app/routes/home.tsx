import type { Route } from "./+types/home";
import { WaitingPage } from "~/components/waiting-page";
import { useNavigate, useSearchParams } from "react-router";
import React from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Queue Management" },
    { name: "description", content: "Queue Management for events with large traffic" },
  ];
}

function parseTimeString(timeStr: string): Date | null {
  // Parse format HH:MM:SS or HH:MM
  const timeRegex = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/
  const match = timeStr.match(timeRegex)
  
  if (!match) {
    return null
  }

  const hours = parseInt(match[1], 10)
  const minutes = parseInt(match[2], 10)
  const seconds = match[3] ? parseInt(match[3], 10) : 0

  // Validate time values
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59) {
    return null
  }

  // Create date with today's date and specified time (local timezone)
  const today = new Date()
  const eventTime = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    hours,
    minutes,
    seconds
  )

  return eventTime
}

export default function Home() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  
  // Get 'end' query parameter
  const endParam = searchParams.get("end")
  
  // Use useMemo to prevent recalculation on every render (fixes flash)
  const eventStartTime = React.useMemo(() => {
    if (!endParam) {
      return null
    }
    
    // Parse the time string (format: HH:MM:SS)
    const parsedTime = parseTimeString(endParam)
    return parsedTime
  }, [endParam])

  const handleEnterQueue = () => {
    // Redirect directly to booking page after entering queue
    navigate("/booking")
  }

  return (
    <WaitingPage
      eventStartTime={eventStartTime}
      onEnterQueue={handleEnterQueue}
    />
  )
}
