"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/AppShell";
import { Card, CardLabel } from "@/components/ui/Card";
import { Chips, Input } from "@/components/ui/Field";
import { BASE } from "@/lib/base";
import { useCitadel, useHydrated } from "@/lib/store";
import { todayKey } from "@/lib/time";

type PermissionState = "granted" | "denied" | "default" | "unsupported";

function readPermission(): PermissionState {
  if (typeof window === "undefined" || !("Notification" in window))
    return "unsupported";
  return Notification.permission as PermissionState;
}

const ON_OFF = [
  { id: "on", label: "On" },
  { id: "off", label: "Off" },
];

export default function NotificationsPage() {
  const hydrated = useHydrated();
  const settings = useCitadel((s) => s.settings);
  const setSettings = useCitadel((s) => s.setSettings);
  const [perm, setPerm] = useState<PermissionState | null>(null);

  useEffect(() => {
    setPerm(readPermission());
  }, []);

  function toggleReminders(next: boolean) {
    setSettings({ remindersEnabled: next });
    if (
      next &&
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      Notification.requestPermission().then((p) =>
        setPerm(p as PermissionState)
      );
    }
  }

  /* Best-effort local scheduler: checks once a minute while the app runs. */
  useEffect(() => {
    if (!hydrated || !settings.remindersEnabled || perm !== "granted") return;

    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;
      const today = todayKey();
      const slots: { slot: string; time: string; body: string; href: string }[] =
        [
          {
            slot: "morning",
            time: settings.morningTime,
            body: "Begin deliberately. A few minutes of morning preparation before the day begins its demands.",
            href: `${BASE}/morning/`,
          },
          {
            slot: "evening",
            time: settings.eveningTime,
            body: "Review the day before it closes — what went well, what fell short, what to carry forward.",
            href: `${BASE}/evening/`,
          },
        ];
      if (settings.middayReset) {
        slots.push({
          slot: "midday",
          time: "13:00",
          body: "A midday pause. Set aside what is not yours; return to what is.",
          href: `${BASE}/reset/`,
        });
      }
      for (const s of slots) {
        if (hhmm !== s.time) continue;
        const key = `citadel-last-notified-${s.slot}`;
        if (localStorage.getItem(key) === today) continue;
        localStorage.setItem(key, today);
        try {
          const n = new Notification("What is within my control?", {
            body: s.body,
            icon: `${BASE}/icons/icon-192.png`,
            tag: `citadel-${s.slot}`,
          });
          n.onclick = () => {
            window.focus();
            location.href = s.href;
          };
        } catch {
          // Notification construction can throw on some platforms; fail quietly.
        }
      }
    };

    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, [
    hydrated,
    perm,
    settings.remindersEnabled,
    settings.morningTime,
    settings.eveningTime,
    settings.middayReset,
  ]);

  if (!hydrated) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="skeleton h-10 w-56 mb-6 rounded-field" />
        <div className="space-y-4">
          <div className="skeleton h-32 rounded-card" />
          <div className="skeleton h-40 rounded-card" />
        </div>
      </main>
    );
  }

  const permLine =
    perm === "granted"
      ? "Notifications are allowed in this browser."
      : perm === "denied"
        ? "Notifications are blocked. To change this, allow notifications for this site in your browser or system settings."
        : perm === "unsupported"
          ? "This browser does not support notifications."
          : "Permission has not been requested yet — it will be asked for when you turn reminders on.";

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="Settings"
        title="Notifications"
        lede="Gentle reminders for the morning and evening practice. Everything is scheduled on this device."
      />

      <div className="space-y-4">
        <Card className="p-5 sm:p-6 space-y-4">
          <CardLabel>Reminders</CardLabel>
          <Chips
            label="Practice reminders"
            options={ON_OFF}
            value={settings.remindersEnabled ? "on" : "off"}
            onChange={(v) => toggleReminders(v === "on")}
          />
          <p role="status" className="text-sm text-mute leading-relaxed">
            {permLine}
          </p>
        </Card>

        <Card className="p-5 sm:p-6 space-y-5">
          <CardLabel>Times</CardLabel>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Morning reminder"
              type="time"
              value={settings.morningTime}
              onChange={(e) => setSettings({ morningTime: e.target.value })}
            />
            <Input
              label="Evening reminder"
              type="time"
              value={settings.eveningTime}
              onChange={(e) => setSettings({ eveningTime: e.target.value })}
            />
          </div>
          <Chips
            label="Midday reset nudge (1pm)"
            options={ON_OFF}
            value={settings.middayReset ? "on" : "off"}
            onChange={(v) => setSettings({ middayReset: v === "on" })}
          />
          <Chips
            label="Weekly review reminder"
            options={ON_OFF}
            value={settings.weeklyReview ? "on" : "off"}
            onChange={(v) => setSettings({ weeklyReview: v === "on" })}
          />
        </Card>

        <Card className="p-5 sm:p-6 space-y-3">
          <CardLabel>How reminders work here</CardLabel>
          <p className="text-sm text-mute leading-relaxed">
            This is a fully local app with no server, so reminders fire when
            the app is open, or installed and running in the background where
            your platform allows it. That means they are best-effort, not
            guaranteed.
          </p>
          <p className="text-sm text-mute leading-relaxed">
            If the practice matters to you, pair it with a recurring phone
            alarm or shortcut at the same times — an alarm never depends on a
            browser being awake.
          </p>
          <p className="text-sm text-mute leading-relaxed">
            On iOS, install the app to your Home Screen first (Share → Add to
            Home Screen); Safari tabs alone cannot show notifications.
          </p>
        </Card>

        <Card className="p-5 sm:p-6 space-y-2">
          <CardLabel>Quiet by design</CardLabel>
          <p className="text-sm text-mute leading-relaxed">
            At most one notification per slot per day, worded to be
            silent-friendly, and easy to switch off above. The practice should
            invite you, not chase you.
          </p>
        </Card>
      </div>
    </main>
  );
}
