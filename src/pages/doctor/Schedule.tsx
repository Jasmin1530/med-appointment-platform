import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon } from "lucide-react";

export default function DoctorSchedule() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-white">My Schedule</h1>
                <Button>
                    <CalendarIcon className="mr-2 h-4 w-4" /> Sync with Calendar
                </Button>
            </div>

            <Card className="bg-white/80 dark:bg-slate-950/50 backdrop-blur-lg border-none shadow-md">
                <CardHeader>
                    <CardTitle>Weekly Availability</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-64 flex items-center justify-center border-dashed border-2 border-slate-300 rounded-md">
                        <p className="text-muted-foreground">Calendar view placeholder</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
