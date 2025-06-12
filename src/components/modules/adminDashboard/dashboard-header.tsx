import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"

export function DashboardHeader() {
  return (
    <div className="flex items-center justify-end">
      

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <Avatar className="h-10 w-10">
            <AvatarImage src="/placeholder.svg?height=32&width=32" />
            <AvatarFallback>AA</AvatarFallback>
          </Avatar>
          <span className="text-lg font-medium">Ashik Abdullah</span>
        </div>
      </div>
    </div>
  )
}
