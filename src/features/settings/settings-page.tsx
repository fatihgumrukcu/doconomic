"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Sun, Moon, Monitor, AlertTriangle } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/page-container";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { fadeUp, stagger } from "@/lib/animations";
import { cn } from "@/lib/utils";

/* ---------- Profile Tab ---------- */

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  bio: z.string().max(200, "Bio must be under 200 characters").optional(),
  company: z.string().optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
});
type ProfileValues = z.infer<typeof profileSchema>;

function ProfileTab() {
  const { register, handleSubmit, formState: { errors, isDirty, isSubmitting } } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "Alex Doe",
      email: "alex.doe@company.com",
      bio: "Product designer & PDF enthusiast.",
      company: "Acme Corp",
      website: "https://alexdoe.com",
    },
  });

  const onSubmit = async (_values: ProfileValues) => {
    await new Promise((r) => setTimeout(r, 800));
  };

  return (
    <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-6">
      {/* Avatar section */}
      <motion.div variants={fadeUp} className="flex items-center gap-4">
        <Avatar fallback="AD" size="xl" />
        <div>
          <p className="text-sm font-medium text-foreground">Profile photo</p>
          <p className="text-xs text-muted-foreground mt-0.5">JPG or PNG, max 2 MB</p>
          <div className="mt-2 flex items-center gap-2">
            <Button variant="outline" size="sm">Change photo</Button>
            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Remove</Button>
          </div>
        </div>
      </motion.div>

      <Separator />

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <motion.div variants={fadeUp} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Full name"
            {...register("name")}
            error={errors.name?.message}
          />
          <Input
            label="Email address"
            type="email"
            {...register("email")}
            error={errors.email?.message}
          />
        </motion.div>

        <motion.div variants={fadeUp} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Company"
            placeholder="Your company"
            {...register("company")}
          />
          <Input
            label="Website"
            placeholder="https://"
            {...register("website")}
            error={errors.website?.message}
          />
        </motion.div>

        <motion.div variants={fadeUp}>
          <Textarea
            label="Bio"
            placeholder="Tell us a bit about yourself..."
            showCount
            maxLength={200}
            {...register("bio")}
            error={errors.bio?.message}
          />
        </motion.div>

        <motion.div variants={fadeUp} className="flex justify-end">
          <Button type="submit" disabled={!isDirty || isSubmitting}>
            {isSubmitting ? "Saving…" : "Save changes"}
          </Button>
        </motion.div>
      </form>
    </motion.div>
  );
}

/* ---------- Appearance Tab ---------- */

const themeOptions = [
  { value: "light", label: "Light", icon: Sun, description: "Clean, bright interface" },
  { value: "dark", label: "Dark", icon: Moon, description: "Easy on the eyes" },
  { value: "system", label: "System", icon: Monitor, description: "Follows your OS setting" },
] as const;

function AppearanceTab() {
  const { theme, setTheme } = useTheme();

  return (
    <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={fadeUp}>
        <p className="text-sm font-medium text-foreground mb-1">Theme</p>
        <p className="text-xs text-muted-foreground mb-4">Choose how Doconomic looks for you.</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {themeOptions.map(({ value, label, icon: Icon, description }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={cn(
                "flex flex-col gap-3 rounded-xl border p-4 text-left transition-all",
                theme === value
                  ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                  : "border-border bg-canvas-elevated hover:border-primary/30"
              )}
            >
              <div className={cn(
                "flex h-8 w-8 items-center justify-center rounded-lg",
                theme === value ? "bg-primary/15" : "bg-secondary/50"
              )}>
                <Icon className={cn("h-4 w-4", theme === value ? "text-primary" : "text-muted-foreground")} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </button>
          ))}
        </div>
      </motion.div>

      <Separator />

      <motion.div variants={fadeUp}>
        <p className="text-sm font-medium text-foreground mb-1">Sidebar</p>
        <p className="text-xs text-muted-foreground mb-4">Control the sidebar default state.</p>
        <div className="flex items-center justify-between rounded-xl border border-border bg-canvas-elevated px-4 py-3">
          <div>
            <p className="text-sm text-foreground">Collapsed by default</p>
            <p className="text-xs text-muted-foreground">Start with the sidebar minimized</p>
          </div>
          <Switch />
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Notifications Tab ---------- */

const notificationItems = [
  { id: "upload", label: "Upload complete", description: "When a document finishes processing", defaultChecked: true },
  { id: "share", label: "Document shared", description: "When someone shares a document with you", defaultChecked: true },
  { id: "comment", label: "New comments", description: "When someone comments on your document", defaultChecked: false },
  { id: "storage", label: "Storage alerts", description: "When you reach 80% of your storage limit", defaultChecked: true },
  { id: "billing", label: "Billing updates", description: "Receipts and plan change notifications", defaultChecked: true },
  { id: "product", label: "Product updates", description: "New features and improvements", defaultChecked: false },
];

function NotificationsTab() {
  const [states, setStates] = React.useState<Record<string, boolean>>(
    Object.fromEntries(notificationItems.map((n) => [n.id, n.defaultChecked]))
  );

  return (
    <motion.div variants={stagger(0.05)} initial="hidden" animate="show" className="space-y-3">
      {notificationItems.map((item) => (
        <motion.div
          key={item.id}
          variants={fadeUp}
          className="flex items-center justify-between rounded-xl border border-border bg-canvas-elevated px-4 py-3"
        >
          <div>
            <p className="text-sm font-medium text-foreground">{item.label}</p>
            <p className="text-xs text-muted-foreground">{item.description}</p>
          </div>
          <Switch
            checked={states[item.id]}
            onCheckedChange={(v) => setStates((prev) => ({ ...prev, [item.id]: v }))}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ---------- Account Tab ---------- */

function AccountTab() {
  return (
    <motion.div variants={stagger(0.06)} initial="hidden" animate="show" className="space-y-6">
      {/* Plan info */}
      <motion.div variants={fadeUp} className="rounded-xl border border-border bg-canvas-elevated px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Current plan</p>
            <p className="text-xs text-muted-foreground mt-0.5">You are on the Pro plan, billed monthly.</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="brand">Pro</Badge>
            <Button variant="outline" size="sm">Manage plan</Button>
          </div>
        </div>
      </motion.div>

      {/* Password */}
      <motion.div variants={fadeUp}>
        <p className="text-sm font-semibold text-foreground mb-3">Change password</p>
        <div className="space-y-3">
          <Input label="Current password" type="password" placeholder="••••••••" />
          <Input label="New password" type="password" placeholder="••••••••" />
          <Input label="Confirm new password" type="password" placeholder="••••••••" />
          <div className="flex justify-end">
            <Button variant="outline">Update password</Button>
          </div>
        </div>
      </motion.div>

      <Separator />

      {/* Danger zone */}
      <motion.div variants={fadeUp}>
        <p className="text-sm font-semibold text-foreground mb-1">Danger zone</p>
        <p className="text-xs text-muted-foreground mb-4">These actions are permanent and cannot be undone.</p>
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-destructive/15">
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">Delete account</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Permanently delete your account and all associated data. This cannot be reversed.
              </p>
            </div>
            <Button variant="destructive" size="sm" className="shrink-0">
              Delete account
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Settings Page ---------- */

export function SettingsPage() {
  return (
    <PageContainer maxWidth="2xl">
      <PageHeader
        title="Settings"
        description="Manage your account preferences and workspace settings."
      />

      <TabsRoot defaultValue="profile">
        <TabsList className="mb-6">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="appearance">
          <AppearanceTab />
        </TabsContent>
        <TabsContent value="notifications">
          <NotificationsTab />
        </TabsContent>
        <TabsContent value="account">
          <AccountTab />
        </TabsContent>
      </TabsRoot>
    </PageContainer>
  );
}
