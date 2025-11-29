import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { items } from "@/lib/data";

export default function NewItemPage() {
    const categories = [...new Set(items.map(item => item.category))];

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" className="h-7 w-7" asChild>
                    <Link href="/dashboard/admin/inventory">
                        <ChevronLeft className="h-4 w-4" />
                        <span className="sr-only">Back</span>
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Add New Item</h1>
                    <p className="text-muted-foreground">Fill in the details to add a new item to your club's inventory.</p>
                </div>
            </div>

            <Card>
                <form>
                    <CardContent className="pt-6 grid gap-6">
                         <div className="grid gap-3">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" type="text" className="w-full" placeholder="e.g. Canon DSLR Camera"/>
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="description">Description</Label>
                            <Textarea id="description" placeholder="A short description of the item..."/>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="grid gap-3">
                                <Label htmlFor="category">Category</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map(cat => (
                                            <SelectItem key={cat} value={cat} className="capitalize">{cat}</SelectItem>
                                        ))}
                                         <SelectItem value="new">Create new...</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-3">
                                <Label htmlFor="quantity">Total Quantity</Label>
                                <Input id="quantity" type="number" defaultValue="1" />
                            </div>
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="location">Location / Base</Label>
                            <Input id="location" type="text" className="w-full" placeholder="e.g. Electronics Club Lab, Room 101"/>
                        </div>
                         <div className="grid gap-3">
                            <Label htmlFor="image-url">Image URL (Optional)</Label>
                            <Input id="image-url" type="text" className="w-full" placeholder="https://..."/>
                        </div>
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" asChild>
                                <Link href="/dashboard/admin/inventory">Cancel</Link>
                            </Button>
                            <Button type="submit">Save Item</Button>
                        </div>
                    </CardContent>
                </form>
            </Card>
        </div>
    )
}
