
"use client"

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface OverviewItem {
  title: string
  value: string
  icon: string
  bgColor: string
  iconColor: string
}

const overviewData: OverviewItem[] = [
  {
    title: "Booking Request",
    value: "0",
    icon: "/admin-icon/booking-request.svg",
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    title: "In Person Booking",
    value: "125",
    icon: "/admin-icon/person-booking.svg",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    title: "Online Booking",
    value: "125",
    icon: "/admin-icon/online-booking.svg",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Completed Booking",
    value: "125K",
    icon: "/admin-icon/completed-booking.svg",
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    title: "Cancelled Booking",
    value: "125K",
    icon: "/admin-icon/cancelled-booking.svg",
    bgColor: "bg-red-50",
    iconColor: "text-red-600",
  },
];

type TimeRange = "today" | "weekly" | "monthly" | "yearly";

export function OverviewCards() {
  const [timeRange, setTimeRange] = useState<TimeRange>("today");

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold text-[#0B1023]">Overview</h3>
        <Tabs value={timeRange} onValueChange={(value) => setTimeRange(value as TimeRange)}>
          <TabsList className="grid w-full max-w-xs grid-cols-4 bg-gray-100 p-1 rounded-[8px]">
            <TabsTrigger 
              value="today" 
              className={`text-xs ${timeRange === 'today' ? 'bg-white shadow-sm' : ''}`}
            >
              Today
            </TabsTrigger>
            <TabsTrigger 
              value="weekly" 
              className={`text-xs ${timeRange === 'weekly' ? 'bg-white shadow-sm' : ''}`}
            >
              Weekly
            </TabsTrigger>
            <TabsTrigger 
              value="monthly" 
              className={`text-xs ${timeRange === 'monthly' ? 'bg-white shadow-sm' : ''}`}
            >
              Monthly
            </TabsTrigger>
            <TabsTrigger 
              value="yearly" 
              className={`text-xs ${timeRange === 'yearly' ? 'bg-white shadow-sm' : ''}`}
            >
              Yearly
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {overviewData.map((item, index) => (
          <Card key={index} className="border border-[#C4C4C4] h-[108px]">
            <CardContent className="px-6">
              <div className="flex items-center justify-start gap-3">
                <div className={`p-2 rounded-lg ${item.bgColor}`}>
                  <Image 
                    src={item.icon} 
                    alt={item.title}
                    width={20}
                    height={20}
                    className={item.iconColor}
                  />
                </div>
                <div>
                  <p className="text-md text-gray-600 mb-1">{item.title}</p>
                  <p className="text-lg font-bold text-gray-900">{item.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}