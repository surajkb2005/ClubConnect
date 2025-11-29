import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Bell,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRightCircle,
  Undo2,
  AlertTriangle,
} from "lucide-react";
import { borrowRequests, users } from "@/lib/data";
import type { BorrowRequestStatus } from "@/lib/definitions";
import { format, formatDistanceToNow } from "date-fns";

const currentUser = users.find(u => u.role === 'student'); // Mock student

const statusIcons: Record<BorrowRequestStatus, React.ReactNode> = {
  PENDING_APPROVAL: <Clock className="w-4 h-4 text-yellow-500" />,
  APPROVED: <CheckCircle2 className="w-4 h-4 text-blue-500" />,
  REJECTED: <XCircle className="w-4 h-4 text-red-500" />,
  ISSUED: <ArrowRightCircle className="w-4 h-4 text-green-500" />,
  RETURNED: <Undo2 className="w-4 h-4 text-gray-500" />,
  OVERDUE: <AlertTriangle className="w-4 h-4 text-orange-500" />,
};

const statusText: Record<BorrowRequestStatus, string> = {
  PENDING_APPROVAL: "Pending",
  APPROVED: "Approved",
  REJECTED: "Rejected",
  ISSUED: "Issued",
  RETURNED: "Returned",
  OVERDUE: "Overdue",
};

export default function StudentDashboardPage() {
  if (!currentUser) return null;

  const myRequests = borrowRequests.filter(
    (req) => req.studentId === currentUser.id
  );
  const currentItems = myRequests.filter((req) =>
    ["ISSUED", "OVERDUE"].includes(req.status)
  );
  const recentRequests = myRequests.slice(0, 5);

  const notifications = myRequests
    .filter((req) => ["APPROVED", "REJECTED"].includes(req.status))
    .slice(0, 2);

  return (
    <div className="grid gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome, {currentUser.username}!</h1>
        <p className="text-muted-foreground">Here's a summary of your borrowing activity.</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Current Borrowings</CardTitle>
            <CardDescription>Items you currently have checked out.</CardDescription>
          </CardHeader>
          <CardContent>
            {currentItems.length > 0 ? (
               <ul className="space-y-2">
                {currentItems.map(item => (
                  <li key={item.id} className="text-sm">
                    <span className="font-medium">{item.itemName}</span> - Due: {item.dueDate ? format(new Date(item.dueDate), "PP") : "N/A"}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No items currently borrowed.</p>
            )}
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
           <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Recent updates on your requests.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {notifications.length > 0 ? (
                notifications.map(notif => (
                <Alert key={notif.id} variant={notif.status === 'REJECTED' ? 'destructive' : 'default'}>
                  <Bell className="h-4 w-4" />
                  <AlertTitle>Request {statusText[notif.status]}</AlertTitle>
                  <AlertDescription>
                    Your request for <strong>{notif.itemName}</strong> has been {statusText[notif.status].toLowerCase()}.
                  </AlertDescription>
                </Alert>
                ))
            ) : (
                <p className="text-sm text-muted-foreground">No new notifications.</p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>My Recent Requests</CardTitle>
          <CardDescription>A list of your 5 most recent borrow requests.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Club</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Requested</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentRequests.map((req) => (
                <TableRow key={req.id}>
                  <TableCell className="font-medium">{req.itemName}</TableCell>
                  <TableCell>{req.clubName}</TableCell>
                  <TableCell>
                    <Badge variant={req.status === 'REJECTED' || req.status === 'OVERDUE' ? 'destructive' : 'secondary'} className="flex items-center gap-2 w-fit">
                      {statusIcons[req.status]}
                      <span>{statusText[req.status]}</span>
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">{formatDistanceToNow(new Date(req.createdAt), { addSuffix: true })}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
