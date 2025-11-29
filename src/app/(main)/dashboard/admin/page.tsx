import Link from "next/link";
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
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Box,
  FileClock,
  Check,
  X,
  Users,
} from "lucide-react";
import { borrowRequests, items, users, clubs } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";

const currentUser = users.find(u => u.role === 'club_admin');

export default function AdminDashboardPage() {
    if (!currentUser) return null;

    const myClubIds = clubs.filter(c => c.adminIds.includes(currentUser.id)).map(c => c.id);
    const myItems = items.filter(item => myClubIds.includes(item.clubId));
    const myRequests = borrowRequests.filter(req => myItems.some(item => item.id === req.itemId));
    
    const totalItems = myItems.length;
    const pendingRequestsCount = myRequests.filter(req => req.status === 'PENDING_APPROVAL').length;
    const issuedItemsCount = myRequests.filter(req => req.status === 'ISSUED' || req.status === 'OVERDUE').length;

    const recentPendingRequests = myRequests.filter(req => req.status === 'PENDING_APPROVAL').slice(0, 5);


    const stats = [
        { title: "Total Items", value: totalItems, icon: <Box className="w-6 h-6 text-muted-foreground"/>, href: "/dashboard/admin/inventory" },
        { title: "Pending Requests", value: pendingRequestsCount, icon: <FileClock className="w-6 h-6 text-muted-foreground"/>, href: "/dashboard/admin/requests" },
        { title: "Items Issued", value: issuedItemsCount, icon: <ArrowRight className="w-6 h-6 text-muted-foreground"/>, href: "/dashboard/admin/requests" }
    ];

  return (
    <div className="grid gap-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your club's items and requests.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stats.map(stat => (
                 <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                        {stat.icon}
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <Link href={stat.href} className="text-xs text-muted-foreground flex items-center hover:underline">
                            View All <ArrowRight className="w-3 h-3 ml-1"/>
                        </Link>
                    </CardContent>
                </Card>
            ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
            <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>Pending Requests</CardTitle>
                    <CardDescription>New requests that need your approval.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student</TableHead>
                                <TableHead>Item</TableHead>
                                <TableHead>Requested</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                           {recentPendingRequests.length > 0 ? recentPendingRequests.map((req) => (
                                <TableRow key={req.id}>
                                <TableCell className="font-medium">{req.studentName}</TableCell>
                                <TableCell>{req.itemName}</TableCell>
                                <TableCell>{formatDistanceToNow(new Date(req.createdAt), { addSuffix: true })}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon"><Check className="w-4 h-4 text-green-600"/></Button>
                                    <Button variant="ghost" size="icon"><X className="w-4 h-4 text-red-600"/></Button>
                                </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground">No pending requests.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Quick Links</CardTitle>
                    <CardDescription>Jump to common admin tasks.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <Button asChild className="w-full justify-start" variant="outline"><Link href="/dashboard/admin/inventory/new"><Box className="mr-2 h-4 w-4"/> Add New Item</Link></Button>
                    <Button asChild className="w-full justify-start" variant="outline"><Link href="/dashboard/admin/inventory"><Users className="mr-2 h-4 w-4"/> Manage Inventory</Link></Button>
                    <Button asChild className="w-full justify-start" variant="outline"><Link href="/dashboard/admin/requests"><FileClock className="mr-2 h-4 w-4"/> View All Requests</Link></Button>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
