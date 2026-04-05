"use client";

import { Users, UserPlus, Calendar, Award, Plus, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { KPICard } from "@/components/dashboard/KPICard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const headcountData = [
  { dept: "Engineering", count: 42 },
  { dept: "Marketing", count: 18 },
  { dept: "Sales", count: 24 },
  { dept: "Operations", count: 15 },
  { dept: "Finance", count: 12 },
  { dept: "HR", count: 8 },
  { dept: "Legal", count: 5 },
  { dept: "Design", count: 11 },
  { dept: "Support", count: 12 },
];

const employees = [
  { name: "Anna Schmidt", position: "VP Engineering", dept: "Engineering", status: "ACTIVE", avatar: "AS", joined: "Jan 2024", salary: "€125.000" },
  { name: "Thomas Berger", position: "Head of Sales", dept: "Sales", status: "ACTIVE", avatar: "TB", joined: "Mär 2024", salary: "€98.000" },
  { name: "Lisa Weber", position: "Senior Developer", dept: "Engineering", status: "ACTIVE", avatar: "LW", joined: "Jun 2024", salary: "€85.000" },
  { name: "Markus Klein", position: "Marketing Manager", dept: "Marketing", status: "ON_LEAVE", avatar: "MK", joined: "Sep 2024", salary: "€72.000" },
  { name: "Julia Schneider", position: "UX Designer", dept: "Design", status: "ACTIVE", avatar: "JS", joined: "Nov 2024", salary: "€68.000" },
  { name: "David Hoffmann", position: "DevOps Engineer", dept: "Engineering", status: "ACTIVE", avatar: "DH", joined: "Jan 2025", salary: "€82.000" },
  { name: "Sarah Fischer", position: "Account Executive", dept: "Sales", status: "ACTIVE", avatar: "SF", joined: "Feb 2025", salary: "€65.000" },
  { name: "Felix Wagner", position: "Controller", dept: "Finance", status: "ACTIVE", avatar: "FW", joined: "Apr 2025", salary: "€78.000" },
];

const statusMap: Record<string, { variant: "success" | "warning" | "danger"; label: string }> = {
  ACTIVE: { variant: "success", label: "Aktiv" },
  ON_LEAVE: { variant: "warning", label: "Abwesend" },
  TERMINATED: { variant: "danger", label: "Ausgetreten" },
};

export default function HRPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">HR</h1>
          <p className="text-sm text-muted-foreground">Mitarbeiter, Abteilungen und Recruiting</p>
        </div>
        <Button variant="gold" size="sm"><Plus className="h-4 w-4" />Neuer Mitarbeiter</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPICard title="Mitarbeiter gesamt" value="147" change="+5" changeType="positive" icon={Users} />
        <KPICard title="Offene Stellen" value="4" change="+2" changeType="neutral" icon={UserPlus} />
        <KPICard title="Ø Betriebszugehörigkeit" value="2.4 Jahre" change="+0.3" changeType="positive" icon={Calendar} />
        <KPICard title="Performance Score" value="4.2/5" change="+0.1" changeType="positive" icon={Award} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Headcount nach Abteilung</h3>
          <p className="text-xs text-muted-foreground mb-4">147 Mitarbeiter in 9 Abteilungen</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={headcountData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 11 }} angle={-20} textAnchor="end" height={50} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#888", fontSize: 12 }} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="count" fill="#c8a97e" radius={[6, 6, 0, 0]} barSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold">Offene Stellen</h3>
          <p className="text-xs text-muted-foreground mb-4">4 aktive Stellenausschreibungen</p>
          <div className="space-y-3">
            {[
              { title: "Senior Backend Developer", dept: "Engineering", applicants: 12 },
              { title: "Product Manager", dept: "Product", applicants: 8 },
              { title: "Sales Development Rep", dept: "Sales", applicants: 15 },
              { title: "Data Analyst", dept: "Analytics", applicants: 6 },
            ].map((job) => (
              <div key={job.title} className="rounded-xl border border-border p-3">
                <p className="text-sm font-medium">{job.title}</p>
                <p className="text-xs text-muted-foreground">{job.dept}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant="gold" className="text-[10px]">{job.applicants} Bewerber</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Employee Table */}
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold">Mitarbeiterverzeichnis</h3>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Suchen..." className="h-9 pl-9 text-sm" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-xs font-medium text-muted-foreground">
                <th className="pb-3 pr-4">Mitarbeiter</th>
                <th className="pb-3 pr-4">Position</th>
                <th className="pb-3 pr-4">Abteilung</th>
                <th className="pb-3 pr-4">Eintritt</th>
                <th className="pb-3 pr-4 text-right">Gehalt</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.name} className="border-b border-border/50 transition-colors hover:bg-muted/30">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-muted text-xs">{emp.avatar}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{emp.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-sm">{emp.position}</td>
                  <td className="py-3 pr-4 text-sm text-muted-foreground">{emp.dept}</td>
                  <td className="py-3 pr-4 text-sm text-muted-foreground">{emp.joined}</td>
                  <td className="py-3 pr-4 text-right text-sm font-medium">{emp.salary}</td>
                  <td className="py-3">
                    <Badge variant={statusMap[emp.status].variant}>{statusMap[emp.status].label}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
