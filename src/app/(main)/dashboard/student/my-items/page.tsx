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
import {
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRightCircle,
  Undo2,
  AlertTriangle,
} from "lucide-react";
import { borrowRequests, users } from "@/lib/data";
import type { BorrowRequestStatus } from "@/lib/definitions";
import { format } from "date-fns";

const currentUser = users.find(u => u.role === 'student'); // Mock student

const statusConfig: Record<BorrowRequestStatus, { icon: React.ReactNode; text: string; variant: "default" | "secondary" | "destructive" | "outline" | null | undefined }> = {
  PENDING_APPROVAL: { icon: <Clock className="w-4 h-4" />, text: "Pending", variant: "secondary" },
  APPROVED: { icon: <CheckCircle2 className="w-4 h-4" />, text: "Approved", variant: "default" },
  REJECTED: { icon: <XCircle className="w-4 h-4" />, text: "Rejected", variant: "destructive" },
  ISSUED: { icon: <ArrowRightCircle className="w-4 h-4" />, text: "Issued", variant: "default" },
  RETURNED: { icon: <Undo2 className="w-4 h-4" />, text: "Returned", variant: "outline" },
  OVERDUE: { icon: <AlertTriangle className="w-4 h-4" />, text: "Overdue", variant: "destructive" },
};


export default function MyItemsPage() {
    if (!currentUser) return null;

    const myRequests = borrowRequests.filter(req => req.studentId === currentUser.id);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Items & Requests</h1>
                <p className="text-muted-foreground">A complete history of your borrowing activity.</p>
            </div>
            <Card>
                <CardContent className="pt-6">
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>Club</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>From</TableHead>
                        <TableHead>To</TableHead>
                        <TableHead className="text-right">Due Date</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {myRequests.map((req) => {
                        const config = statusConfig[req.status];
                        return (
                            <TableRow key={req.id}>
                                <TableCell className="font-medium">{req.itemName}</TableCell>
                                <TableCell>{req.clubName}</TableCell>
                                <TableCell>
                                    <Badge variant={config.variant} className="flex items-center gap-2 w-fit">
                                    {config.icon}
                                    <span>{config.text}</span>
                                    </Badge>
                                </TableCell>
                                <TableCell>{format(new Date(req.requestedStartDate), "PP")}</TableCell>
                                <TableCell>{format(new Date(req.requestedReturnDate), "PP")}</TableCell>
                                <TableCell className="text-right">{req.dueDate ? format(new Date(req.dueDate), "PP") : "N/A"}</TableCell>
                            </TableRow>
                        );
                    })}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
        </div>
    );
}
