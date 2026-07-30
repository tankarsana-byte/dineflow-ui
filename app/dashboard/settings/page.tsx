"use client";

import * as React from "react";

import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { RESTAURANT_NAME } from "@/lib/constants";

const TEAM = [
  { name: "Ritika Sharma", role: "Restaurant Manager", initials: "RS" },
  { name: "Aman Gupta", role: "Head Waiter", initials: "AG" },
  { name: "Priya Nair", role: "Waiter", initials: "PN" },
  { name: "Karan Mehta", role: "Waiter", initials: "KM" },
  { name: "Chef Vikram", role: "Head Chef", initials: "CV" },
];

const NOTIFICATION_PREFS = [
  { id: "orders", label: "New order alerts", description: "Get notified the moment a new order is placed." },
  { id: "delays", label: "Kitchen delay warnings", description: "Alert when a ticket exceeds its target time." },
  { id: "inventory", label: "Low stock alerts", description: "Notify when any ingredient crosses its threshold." },
  { id: "reservations", label: "Reservation reminders", description: "Reminders 30 minutes before a booking." },
];

export default function SettingsPage() {
  const [prefs, setPrefs] = React.useState<Record<string, boolean>>({
    orders: true,
    delays: true,
    inventory: true,
    reservations: false,
  });

  return (
    <div>
      <PageHeader title="Settings" description="Manage your restaurant profile, team, and preferences." />

      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Restaurant Profile</CardTitle>
              <CardDescription>This information appears on receipts and the customer app.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16 border border-border">
                  <AvatarFallback className="text-lg">TG</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" size="sm">
                    Change logo
                  </Button>
                  <p className="mt-1 text-xs text-muted-foreground">PNG or SVG, up to 2MB.</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="restaurant-name">Restaurant name</Label>
                  <Input id="restaurant-name" defaultValue={RESTAURANT_NAME} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">Contact number</Label>
                  <Input id="phone" defaultValue="+91 98765 43210" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" defaultValue="14 MG Road, Bengaluru, Karnataka 560001" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="tables">Total tables</Label>
                  <Input id="tables" type="number" defaultValue={36} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cuisine">Primary cuisine</Label>
                  <Input id="cuisine" defaultValue="Multi-cuisine" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="justify-end gap-2 border-t border-border pt-6">
              <Button variant="outline">Cancel</Button>
              <Button>Save changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what you want to be alerted about in real time.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              {NOTIFICATION_PREFS.map((pref) => (
                <div key={pref.id} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium">{pref.label}</p>
                    <p className="text-xs text-muted-foreground">{pref.description}</p>
                  </div>
                  <Switch
                    checked={prefs[pref.id]}
                    onCheckedChange={(checked) => setPrefs((p) => ({ ...p, [pref.id]: checked }))}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <div>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>People with access to DineFlow AI.</CardDescription>
              </div>
              <Button size="sm">Invite member</Button>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              {TEAM.map((member) => (
                <div key={member.name} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9 border border-border">
                      <AvatarFallback>{member.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                  <Badge variant="outline">Active</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
