import {
  Card,
  CardContent,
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
import { Button } from "@/components/ui/button";
import {
  MoreHorizontal,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRightCircle,
  Undo2,
  AlertTriangle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { borrowRequests, items, users, clubs } from "@/lib/data";
import type { BorrowRequestStatus } from "@/lib/definitions";
import { format } from "date-fns";

const currentUser = users.find(u => u.role === 'club_admin');

const statusConfig: Record<BorrowRequestStatus, { icon: React.ReactNode; text: string; variant: "default" | "secondary" | "destructive" | "outline" | null | undefined }> = {
  PENDING_APPROVAL: { icon: <Clock className="w-4 h-4" />, text: "Pending", variant: "secondary" },
  APPROVED: { icon: <CheckCircle2 className="w-4 h-4 text-blue-500" />, text: "Approved", variant: "secondary" },
  REJECTED: { icon: <XCircle className="w-4 h-4" />, text: "Rejected", variant: "destructive" },
  ISSUED: { icon: <ArrowRightCircle className="w-4 h-4 text-green-500" />, text: "Issued", variant: "secondary" },
  RETURNED: { icon: <Undo2 className="w-4 h-4" />, text: "Returned", variant: "outline" },
  OVERDUE: { icon: <AlertTriangle className="w-4 h-4" />, text: "Overdue", variant: "destructive" },
};

const statuses = Object.keys(statusConfig) as BorrowRequestStatus[];

function RequestsTable({ requests }: { requests: typeof borrowRequests }) {
    if (requests.length === 0) {
        return <div className="text-center text-muted-foreground py-12">No requests found.</div>
    }
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Student</TableHead>
          <TableHead>Item</TableHead>
          <TableHead>Requested Dates</TableHead>
          <TableHead>Status</TableHead>
          <TableHead><span className="sr-only">Actions</span></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {requests.map((req) => {
          const config = statusConfig[req.status];
          return (
            <TableRow key={req.id}>
              <TableCell className="font-medium">{req.studentName}</TableCell>
              <TableCell>{req.itemName}</TableCell>
              <TableCell>{`${format(new Date(req.requestedStartDate), "PP")} - ${format(new Date(req.requestedReturnDate), "PP")}`}</TableCell>
              <TableCell>
                <Badge variant={config.variant} className="flex items-center gap-2 w-fit">
                  {config.icon}
                  <span>{config.text}</span>
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem>Approve</DropdownMenuItem>
                    <DropdownMenuItem>Reject</DropdownMenuItem>
                    <DropdownMenuItem>Mark as Issued</DropdownMenuItem>
                    <DropdownMenuItem>Mark as Returned</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}

export default function AdminRequestsPage() {
    if (!currentUser) return null;
    
    const myClubIds = clubs.filter(c => c.adminIds.includes(currentUser.id)).map(c => c.id);
    const myItems = items.filter(item => myClubIds.includes(item.clubId));
    const myRequests = borrowRequests.filter(req => myItems.some(item => item.id === req.itemId));

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Manage Requests</h1>
                <p className="text-muted-foreground">Approve, issue, and track all borrow requests for your club's items.</p>
            </div>
            <Tabs defaultValue="PENDING_APPROVAL">
                <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
                    {statuses.map(status => (
                        <TabsTrigger key={status} value={status} className="text-xs md:text-sm capitalize">{statusConfig[status].text}</TabsTrigger>
                    ))}
                </TabsList>
                {statuses.map(status => (
                    <TabsContent key={status} value={status}>
                        <Card>
                            <CardContent className="pt-6">
                                <RequestsTable requests={myRequests.filter(r => r.status === status)} />
                            </CardContent>
                        </Card>
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    );
}
