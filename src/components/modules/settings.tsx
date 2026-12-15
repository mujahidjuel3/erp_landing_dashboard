"use client";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";

const preview = (e: React.FormEvent) => { e.preventDefault(); toast.info("Demo only. Connect your API to keep these settings."); };

export function SettingsView() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  return (
    <>
      <PageHeader title="Settings" description="Company details, notifications and appearance." />
      <Tabs defaultValue="company">
        <TabsList><TabsTrigger value="company">Company</TabsTrigger><TabsTrigger value="notify">Notifications</TabsTrigger><TabsTrigger value="look">Appearance</TabsTrigger></TabsList>
        <TabsContent value="company" forceMount className="data-[state=inactive]:hidden">
          <Card className="max-w-2xl">
            <CardHeader><CardTitle>Company profile</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={preview} className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5"><Label htmlFor="company">Company name</Label><Input id="company" defaultValue="Hishab Trading Ltd" required /></div>
                <div className="space-y-1.5"><Label htmlFor="email">Email</Label><Input id="email" type="email" defaultValue="accounts@example.com" required /></div>
                <div className="space-y-1.5"><Label htmlFor="currency">Currency</Label><NativeSelect id="currency"><option>BDT (৳)</option></NativeSelect></div>
                <div className="space-y-1.5"><Label htmlFor="vat">VAT rate (%)</Label><Input id="vat" type="number" defaultValue={15} min={0} max={100} /></div>
                <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="address">Address</Label><Textarea id="address" defaultValue="Dhaka, Bangladesh" /></div>
                <div className="sm:col-span-2"><Button type="submit">Save changes</Button></div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="notify">
          <Card className="max-w-2xl divide-y">
            {["Low stock alerts", "Overdue invoice reminders", "Daily sales summary"].map((label, i) => (
              <div key={label} className="flex items-center justify-between gap-4 p-5"><Label htmlFor={`n${i}`}>{label}</Label><Switch id={`n${i}`} defaultChecked={i < 2} /></div>
            ))}
          </Card>
        </TabsContent>
        <TabsContent value="look">
          <Card className="max-w-2xl">
            <CardHeader><div><CardTitle>Theme</CardTitle><CardDescription>Applies to this browser.</CardDescription></div></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {["light", "dark", "system"].map((t) => (
                <Button key={t} variant={mounted && theme === t ? "default" : "outline"} onClick={() => setTheme(t)} className="capitalize">{t}</Button>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
