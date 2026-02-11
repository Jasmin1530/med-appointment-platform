import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function AdminSettings() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight text-white mb-6">Settings</h1>

            <Card className="bg-white/80 backdrop-blur-lg border-none shadow-md">
                <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="clinic-name">Clinic Name</Label>
                        <Input id="clinic-name" defaultValue="MediConnect" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                        <Switch id="maintenance-mode" />
                    </div>
                    <Button>Save Changes</Button>
                </CardContent>
            </Card>
        </div>
    );
}
