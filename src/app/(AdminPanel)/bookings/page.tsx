import { DashboardLayout } from "@/components/modules/adminDashboard/dashboard-layout"
import { DashboardHeader } from "@/components/modules/adminDashboard/dashboard-header"
import { BookingsTable } from "@/components/modules/adminDashboard/bookings/bookings-table"

export default function BookingsPage() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-6 p-6 ml-[50px]">
        <DashboardHeader />
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Bookings</h1>
          </div>
          <BookingsTable />
        </div>
      </div>
    </DashboardLayout>
  )
}
