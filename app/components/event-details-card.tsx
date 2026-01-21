import { Calendar, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card"
import { cn } from "~/lib/utils"

interface EventDetailsCardProps {
  title: string
  priceRange: string
  date: string
  location: string
  description?: string
  imageUrl?: string
  className?: string
}

export function EventDetailsCard({
  title,
  priceRange,
  date,
  location,
  description,
  imageUrl,
  className,
}: EventDetailsCardProps) {
  return (
    <Card className={cn("border-red-500/20 shadow-md", className)}>
      <CardHeader>
        <CardTitle className="text-xl font-bold mb-2">{title}</CardTitle>
        <p className="text-lg font-semibold text-orange-600">{priceRange}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {imageUrl && (
          <div className="w-full h-32 bg-gray-200 rounded-md overflow-hidden">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Calendar className="size-5 text-gray-600 mt-0.5 shrink-0" />
            <span className="text-sm text-gray-700">{date}</span>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="size-5 text-gray-600 mt-0.5 shrink-0" />
            <span className="text-sm text-gray-700">{location}</span>
          </div>
        </div>

        {description && (
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-600 leading-relaxed">
              {description}
            </p>
          </div>
        )}

        <div className="pt-4 space-y-4">
          <div>
            <h4 className="font-semibold text-sm mb-2">Event details</h4>
            <p className="text-sm text-gray-600">
              Break out to Alcatraz Island and get up close to an icon at the
              Golden Gate Bridge.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
