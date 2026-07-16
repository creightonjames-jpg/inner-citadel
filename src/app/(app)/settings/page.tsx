"use client";

import { PageHeader } from "@/components/AppShell";
import { Card, CardLabel } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Chips, Input } from "@/components/ui/Field";
import { useCitadel, useHydrated } from "@/lib/store";
import { VIRTUES, VIRTUE_META } from "@/lib/types";
import type { ReflectionDepth, Settings, Virtue } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Immediate appearance application (mirrors BootScript behavior)     */
/* ------------------------------------------------------------------ */

function applyTheme(v: Settings["theme"]) {
  document.documentElement.setAttribute(
    "data-theme",
    v === "auto"
      ? new Date().getHours() >= 7 && new Date().getHours() < 19
        ? "light"
        : "dark"
      : v
  );
}

function applyTextSize(v: Settings["textSize"]) {
  if (v === "md") document.documentElement.removeAttribute("data-textsize");
  else document.documentElement.setAttribute("data-textsize", v);
}

function applyFont(v: Settings["font"]) {
  if (v === "lexend") document.documentElement.setAttribute("data-font", "lexend");
  else document.documentElement.removeAttribute("data-font");
}

function applyMotion(reduced: boolean) {
  if (reduced) document.documentElement.setAttribute("data-motion", "reduced");
  else document.documentElement.removeAttribute("data-motion");
}

const ON_OFF = [
  { id: "on", label: "On" },
  { id: "off", label: "Off" },
] as const;

export default function SettingsPage() {
  const hydrated = useHydrated();
  const settings = useCitadel((s) => s.settings);
  const profile = useCitadel((s) => s.profile);
  const setSettings = useCitadel((s) => s.setSettings);
  const setProfile = useCitadel((s) => s.setProfile);

  if (!hydrated) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="skeleton h-10 w-48 mb-6 rounded-field" />
        <div className="space-y-4">
          <div className="skeleton h-40 rounded-card" />
          <div className="skeleton h-40 rounded-card" />
          <div className="skeleton h-40 rounded-card" />
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        lede="Changes apply immediately and are kept only on this device."
      />

      <div className="space-y-4">
        {/* Profile */}
        <Card className="p-5 sm:p-6 space-y-5">
          <CardLabel>Profile</CardLabel>
          <Input
            label="Your name"
            hint="Used only for greetings. Leave blank if you prefer."
            optional
            value={settings.name}
            onChange={(e) => setSettings({ name: e.target.value })}
            autoComplete="off"
          />
          <Chips<Virtue>
            label="Focus virtue"
            options={VIRTUES.map((v) => ({
              id: v,
              label: VIRTUE_META[v].label,
              description: VIRTUE_META[v].short,
            }))}
            value={profile.focusVirtue}
            onChange={(v) => setProfile({ focusVirtue: v })}
          />
          <Chips<ReflectionDepth>
            label="Reflection depth"
            options={[
              { id: "concise", label: "Concise", description: "Shorter prompts, faster sessions" },
              { id: "balanced", label: "Balanced", description: "The default pace" },
              { id: "deep", label: "Deep", description: "Fuller prompts, slower sessions" },
            ]}
            value={settings.depth}
            onChange={(v) => setSettings({ depth: v })}
          />
        </Card>

        {/* Appearance */}
        <Card className="p-5 sm:p-6 space-y-5">
          <CardLabel>Appearance</CardLabel>
          <Chips<Settings["theme"]>
            label="Theme"
            options={[
              { id: "auto", label: "Auto", description: "Light by day, dark by night" },
              { id: "dark", label: "Dark" },
              { id: "light", label: "Light" },
            ]}
            value={settings.theme}
            onChange={(v) => {
              setSettings({ theme: v });
              applyTheme(v);
            }}
          />
          <Chips<Settings["textSize"]>
            label="Text size"
            options={[
              { id: "sm", label: "Small" },
              { id: "md", label: "Medium" },
              { id: "lg", label: "Large" },
              { id: "xl", label: "Extra large" },
            ]}
            value={settings.textSize}
            onChange={(v) => {
              setSettings({ textSize: v });
              applyTextSize(v);
            }}
          />
          <Chips<Settings["font"]>
            label="Font"
            options={[
              { id: "default", label: "Standard" },
              { id: "lexend", label: "Easier reading (Lexend)" },
            ]}
            value={settings.font}
            onChange={(v) => {
              setSettings({ font: v });
              applyFont(v);
            }}
          />
          <Chips
            label="Reduced motion"
            options={ON_OFF.map((o) => ({ ...o }))}
            value={settings.reducedMotion ? "on" : "off"}
            onChange={(v) => {
              const reduced = v === "on";
              setSettings({ reducedMotion: reduced });
              applyMotion(reduced);
            }}
          />
        </Card>

        {/* Practice */}
        <Card className="p-5 sm:p-6 space-y-5">
          <CardLabel>Practice</CardLabel>
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Morning practice time"
              type="time"
              value={settings.morningTime}
              onChange={(e) => setSettings({ morningTime: e.target.value })}
            />
            <Input
              label="Evening practice time"
              type="time"
              value={settings.eveningTime}
              onChange={(e) => setSettings({ eveningTime: e.target.value })}
            />
          </div>
          <Chips
            label="Haptic feedback"
            options={ON_OFF.map((o) => ({ ...o }))}
            value={settings.haptics ? "on" : "off"}
            onChange={(v) => setSettings({ haptics: v === "on" })}
          />
          <Chips
            label="Sound"
            options={ON_OFF.map((o) => ({ ...o }))}
            value={settings.sound ? "on" : "off"}
            onChange={(v) => setSettings({ sound: v === "on" })}
          />
        </Card>

        {/* The Companion */}
        <Card className="p-5 sm:p-6 space-y-4">
          <CardLabel>The Companion</CardLabel>
          <p className="text-sm text-mute leading-relaxed">
            A scripted Socratic guide that runs entirely on this device. It is
            not an AI service and not a therapist — it asks a fixed sequence of
            questions and never sends your words anywhere.
          </p>
          <Chips
            label="The Companion"
            options={[
              { id: "on", label: "Enabled" },
              { id: "off", label: "Disabled" },
            ]}
            value={settings.companionEnabled ? "on" : "off"}
            onChange={(v) => setSettings({ companionEnabled: v === "on" })}
          />
        </Card>

        {/* Links */}
        <div className="flex flex-wrap gap-3">
          <ButtonLink variant="secondary" href="/settings/notifications">
            Notifications
          </ButtonLink>
          <ButtonLink variant="secondary" href="/settings/privacy">
            Privacy &amp; data
          </ButtonLink>
          <ButtonLink variant="secondary" href="/edition">
            Your edition
          </ButtonLink>
        </div>

        {/* About */}
        <Card className="p-5 sm:p-6 space-y-2">
          <CardLabel>About</CardLabel>
          <p className="text-sm text-ink">The Inner Citadel · local edition</p>
          <p className="text-xs text-faint leading-relaxed">
            Passages are drawn from public-domain translations of Marcus
            Aurelius, Seneca, Epictetus, and other Stoic sources, with honest
            attribution throughout. Paraphrases are marked as such.
          </p>
        </Card>
      </div>
    </main>
  );
}
