import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { clubs, items } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";

export default function BrowseItemsPage() {
  const activeItems = items.filter(item => item.isActive);
  const categories = [...new Set(activeItems.map(item => item.category))];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Browse Items</h1>
        <p className="text-muted-foreground">Find and request items from various college clubs.</p>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        <Input placeholder="Search for items..." className="max-w-sm" />
        <Select>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Filter by Club" />
          </SelectTrigger>
          <SelectContent>
            {clubs.map(club => (
              <SelectItem key={club.id} value={club.name}>{club.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Filter by Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => (
              <SelectItem key={category} value={category} className="capitalize">{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activeItems.map((item) => {
          const club = clubs.find(c => c.id === item.clubId);
          return (
            <Card key={item.id} className="flex flex-col">
              <CardHeader>
                {item.imageUrl && (
                  <div className="relative aspect-video w-full mb-4">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="rounded-md object-cover"
                      data-ai-hint={item.imageHint}
                    />
                  </div>
                )}
                <CardTitle>{item.name}</CardTitle>
                <CardDescription className="capitalize">{club?.name || 'Unknown Club'}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-3">{item.description}</p>
                <div className="mt-4 flex gap-2">
                    <Badge variant="secondary" className="capitalize">{item.category}</Badge>
                    <Badge variant={item.availableQuantity > 0 ? "default" : "destructive"}>
                        {item.availableQuantity > 0 ? `${item.availableQuantity} Available` : 'Unavailable'}
                    </Badge>
                </div>
              </CardContent>
              <CardFooter>
                 <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full" disabled={item.availableQuantity === 0}>Request to Borrow</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Request to Borrow</DialogTitle>
                      <DialogDescription>
                        Select your desired borrowing dates for <strong>{item.name}</strong>.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label>Borrowing Period</Label>
                        <Calendar
                          mode="range"
                          numberOfMonths={1}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit">Submit Request</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
