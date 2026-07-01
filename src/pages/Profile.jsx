import { useState } from "react";
import {
  UserRound,
  Fingerprint,
  Globe,
  Users2,
  Building2,
  Phone,
  ShieldAlert,
  Bell,
  Lock,
  Languages,
  LogOut,
  ChevronRight,
} from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { mockPilgrim } from "../lib/mockData";

const INFO_ROWS = [
  { label: "Nationality", value: mockPilgrim.nationality, icon: Globe },
  { label: "Group", value: mockPilgrim.groupName, icon: Users2 },
  { label: "Accommodation", value: mockPilgrim.accommodation, icon: Building2 },
  { label: "Passport number", value: mockPilgrim.passportNumber, icon: Fingerprint },
  { label: "Phone", value: mockPilgrim.phone, icon: Phone },
  { label: "Emergency contact", value: mockPilgrim.emergencyContact, icon: ShieldAlert },
];

/**
 * Profile — pilgrim details, a few mocked preference toggles, and sign out.
 * onLogout() is provided by App.jsx and just returns to the landing screen —
 * there's no real authentication to sign out of.
 */
function Profile({ onLogout, onOpenAdmin }) {
  const [notifications, setNotifications] = useState(true);
  const [biometricLock, setBiometricLock] = useState(true);

  const initials = mockPilgrim.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <PageContainer title="Profile" subtitle="Your details for this Hajj season.">
      {/* Identity header */}
      <Card padding="lg" className="mb-6 flex items-center gap-4">
        <div className="size-14 rounded-full bg-ink flex items-center justify-center shrink-0">
          <span className="font-display font-bold text-paper text-lg">{initials}</span>
        </div>
        <div className="min-w-0">
          <h2 className="font-display font-semibold text-lg text-ink truncate">
            {mockPilgrim.name}
          </h2>
          <p className="font-mono text-xs text-slate-light truncate">{mockPilgrim.nusukId}</p>
        </div>
      </Card>

      {/* Personal info */}
      <Card padding="lg" className="mb-6">
        <Card.Header eyebrow="Personal information" title="Details" />
        <div className="mt-4 flex flex-col divide-y divide-stone-dark">
          {INFO_ROWS.map((row) => (
            <div key={row.label} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <div className="size-9 rounded-lg bg-stone flex items-center justify-center shrink-0">
                <row.icon className="size-4 text-bronze-dark" strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-light">{row.label}</p>
                <p className="text-sm font-medium text-ink truncate">{row.value}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Preferences */}
      <Card padding="lg" className="mb-6">
        <Card.Header eyebrow="Preferences" title="Settings" />
        <div className="mt-4 flex flex-col divide-y divide-stone-dark">
          <ToggleRow
            icon={Bell}
            label="Push notifications"
            description="Prayer times, payments, and group updates"
            checked={notifications}
            onChange={setNotifications}
          />
          <ToggleRow
            icon={Lock}
            label="Biometric lock"
            description="Require Face ID or fingerprint to open the app"
            checked={biometricLock}
            onChange={setBiometricLock}
          />
          <LinkRow icon={Languages} label="Language" value="English" />
        </div>
      </Card>

      {/* Sign out */}
      <Card padding="lg" className="mb-6">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded-lg"
        >
          <div className="size-9 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
            <LogOut className="size-4 text-red-500" strokeWidth={2} />
          </div>
          <span className="text-sm font-medium text-red-500">Sign out</span>
        </button>
      </Card>

      {/* Demo-only: not part of the pilgrim experience, kept separate on purpose */}
      <button
        onClick={onOpenAdmin}
        className="w-full text-center text-xs text-slate-light hover:text-slate transition-colors py-2 focus-visible:outline-none"
      >
        View admin dashboard (demo)
      </button>
    </PageContainer>
  );
}

function ToggleRow({ icon: Icon, label, description, checked, onChange }) {
  return (
    <div className="flex items-center gap-3 py-3.5 first:pt-0 last:pb-0">
      <div className="size-9 rounded-lg bg-stone flex items-center justify-center shrink-0">
        <Icon className="size-4 text-bronze-dark" strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="text-xs text-slate-light">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange((c) => !c)}
        className={[
          "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2",
          checked ? "bg-bronze" : "bg-stone-dark",
        ].join(" ")}
      >
        <span
          className={[
            "absolute top-0.5 size-5 rounded-full bg-white shadow-soft transition-transform duration-200",
            checked ? "translate-x-[22px]" : "translate-x-0.5",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

function LinkRow({ icon: Icon, label, value }) {
  return (
    <button className="flex items-center gap-3 py-3.5 first:pt-0 last:pb-0 w-full text-left focus-visible:outline-none">
      <div className="size-9 rounded-lg bg-stone flex items-center justify-center shrink-0">
        <Icon className="size-4 text-bronze-dark" strokeWidth={2} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-ink">{label}</p>
      </div>
      <span className="text-sm text-slate-light">{value}</span>
      <ChevronRight className="size-4 text-slate-light" strokeWidth={2} />
    </button>
  );
}

export default Profile;
