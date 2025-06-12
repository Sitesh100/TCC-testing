"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Booking {
  no: number;
  bookingId: string;
  name: string;
  bookingDate: string;
  type: "Online" | "In-Person" | "In-person" | "online";
  status: "Pending" | "Completed" | "Cancelled";
}

const allBookingsData: Booking[] = [
  {
    no: 1,
    bookingId: "#2738299",
    name: "Nelson Mandel",
    bookingDate: "10 Feb 2022",
    type: "Online",
    status: "Pending",
  },
  {
    no: 2,
    bookingId: "#12738182",
    name: "Haniven Muhammad",
    bookingDate: "10 Feb 2022",
    type: "In-Person",
    status: "Pending",
  },
  {
    no: 3,
    bookingId: "#4818929",
    name: "Praja Sulaiman",
    bookingDate: "10 Feb 2022",
    type: "Online",
    status: "Completed",
  },
  {
    no: 4,
    bookingId: "#43192993",
    name: "Jonatan Bule",
    bookingDate: "10 Feb 2022",
    type: "online",
    status: "Completed",
  },
  {
    no: 5,
    bookingId: "#28924998",
    name: "Minangdeng Laka",
    bookingDate: "10 Feb 2022",
    type: "In-person",
    status: "Cancelled",
  },
  {
    no: 6,
    bookingId: "#2738299",
    name: "Nelson Mandel",
    bookingDate: "10 Feb 2022",
    type: "Online",
    status: "Pending",
  },
  {
    no: 7,
    bookingId: "#12738182",
    name: "Haniven Muhammad",
    bookingDate: "10 Feb 2022",
    type: "In-Person",
    status: "Pending",
  },
  {
    no: 8,
    bookingId: "#4818929",
    name: "Praja Sulaiman",
    bookingDate: "10 Feb 2022",
    type: "Online",
    status: "Completed",
  },
  {
    no: 9,
    bookingId: "#43192993",
    name: "Jonatan Bule",
    bookingDate: "10 Feb 2022",
    type: "online",
    status: "Completed",
  },
  {
    no: 10,
    bookingId: "#28924998",
    name: "Minangdeng Laka",
    bookingDate: "10 Feb 2022",
    type: "In-person",
    status: "Cancelled",
  },
];

type BookingStatus = "all" | "pending" | "completed" | "cancelled";

function getStatusBadge(status: Booking["status"]) {
  switch (status.toLowerCase()) {
    case "pending":
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          Pending
        </Badge>
      );
    case "completed":
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          Completed
        </Badge>
      );
    case "cancelled":
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          Cancelled
        </Badge>
      );
    default:
      return <Badge variant="secondary">{status}</Badge>;
  }
}

function filterBookings(bookings: Booking[], filter: BookingStatus) {
  if (filter === "all") return bookings;
  return bookings.filter((booking) => booking.status.toLowerCase() === filter);
}

export function BookingsTable() {
  const [activeFilter, setActiveFilter] = useState<BookingStatus>("all");

  const filteredBookings = filterBookings(allBookingsData, activeFilter);

  return (
    <div className="space-y-4">
      <Tabs
        value={activeFilter}
        onValueChange={(value) => setActiveFilter(value as BookingStatus)}
      >
        <TabsList className="grid w-full max-w-xs grid-cols-4">
          <TabsTrigger value="all" className="text-xs">
            All
          </TabsTrigger>
          <TabsTrigger value="pending" className="text-xs">
            Pending
          </TabsTrigger>
          <TabsTrigger value="completed" className="text-xs">
            Completed
          </TabsTrigger>
          <TabsTrigger value="cancelled" className="text-xs">
            Cancelled
          </TabsTrigger>
        </TabsList>

        <Card className="mt-4">
          <TabsContent value={activeFilter}>
            <CardContent className="p-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-[#00ADEE] font-semibold">
                      No
                    </TableHead>
                    <TableHead className="text-[#00ADEE] font-semibold">
                      Booking ID
                    </TableHead>
                    <TableHead className="text-[#00ADEE] font-semibold">
                      Name
                    </TableHead>
                    <TableHead className="text-[#00ADEE] font-semibold">
                      Booking Date
                    </TableHead>
                    <TableHead className="text-[#00ADEE] font-semibold">
                      Type
                    </TableHead>
                    <TableHead className="text-[#00ADEE] font-semibold">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.map((booking) => (
                    <TableRow key={`${booking.no}-${booking.bookingId}`}>
                      <TableCell>
                        <div className="w-6 h-6 bg-[#FFD400] rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {booking.no}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-[#9E9E9E]">
                        {booking.bookingId}
                      </TableCell>
                      <TableCell className="font-medium text-[#9E9E9E]">{booking.name}</TableCell>
                      <TableCell className="text-[#9E9E9E]">
                        {booking.bookingDate}
                      </TableCell>
                      <TableCell className="capitalize text-[#9E9E9E]">
                        {booking.type}
                      </TableCell>
                      <TableCell>{getStatusBadge(booking.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </TabsContent>
        </Card>
      </Tabs>
    </div>
  );
}
