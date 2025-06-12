import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const bookingsData = [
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
    bookingId: "#28824998",
    name: "Minangdeng Laka",
    bookingDate: "10 Feb 2022",
    type: "In-person",
    status: "Cancelled",
  },
]

function getStatusBadge(status: string) {
  switch (status.toLowerCase()) {
    case "pending":
      return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
    case "completed":
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
    case "cancelled":
      return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelled</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function RecentBookings() {
  return (
<>
<h2 className="text-2xl font-semibold mt-[54px]">Recent Bookings</h2>
    <Card>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-[#00ADEE] font-semibold">No</TableHead>
              <TableHead className="text-[#00ADEE] font-semibold">Booking ID</TableHead>
              <TableHead className="text-[#00ADEE] font-semibold">Name</TableHead>
              <TableHead className="text-[#00ADEE] font-semibold">Booking Date</TableHead>
              <TableHead className="text-[#00ADEE] font-semibold">Type</TableHead>
              <TableHead className="text-[#00ADEE] font-semibold">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookingsData.map((booking) => (
              <TableRow key={booking.no}>
                <TableCell>
                  <div className="w-6 h-6 bg-[#FFD400] rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {booking.no}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-[#9E9E9E]">{booking.bookingId}</TableCell>
                <TableCell className="font-medium text-[#9E9E9E]">{booking.name}</TableCell>
                <TableCell className="font-medium text-[#9E9E9E]">{booking.bookingDate}</TableCell>
                <TableCell className="capitalize text-[#9E9E9E]">{booking.type}</TableCell>
                <TableCell>{getStatusBadge(booking.status)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
    </>
  )
}
