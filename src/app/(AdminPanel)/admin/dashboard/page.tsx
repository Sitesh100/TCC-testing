import { DashboardLayout } from "@/components/modules/adminDashboard/dashboard-layout"
import { DashboardHeader } from "@/components/modules/adminDashboard/dashboard-header"
import { OverviewCards } from "@/components/modules/adminDashboard/overview/overview-cards"
import { RecentBookings } from "@/components/modules/adminDashboard/overview/recent-bookings"

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <div className="flex-1 space-y-6 p-6 ml-[50px]">
        <DashboardHeader />
        <div className="space-y-6">
          <div>
            <h2 className="text-4xl font-bold text-[#0B1023] mb-11">Welcome Back, Ashik Abdullah!</h2>
          </div>
          <OverviewCards />
          <RecentBookings />
        </div>
      </div>
    </DashboardLayout>
  )
}
