import {
  Home,
  Wallet,
  MapPinned,
  Bell,
  UserRound,
  CreditCard,
  PlusCircle,
  Bus,
  UtensilsCrossed,
  BedDouble,
  Undo2,
  Clock,
  ShieldAlert,
  Users2,
  BadgeCheck,
  Fingerprint,
  Receipt,
} from "lucide-react";

// Primary app navigation — used by <Navigation />
export const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "journey", label: "Journey", icon: MapPinned },
  { id: "card", label: "Card", icon: Wallet },
  { id: "alerts", label: "Alerts", icon: Bell },
  { id: "profile", label: "Profile", icon: UserRound },
];

// Sample pilgrim — used across Home, Journey, Landing, Card, and Profile.
export const mockPilgrim = {
  name: "Ahmad Al-Farsi",
  nusukId: "NSK 4471 8823 0192",
  nationality: "Malaysia",
  groupName: "Group 14 — Makkah Al Noor",
  passportNumber: "A2381947",
  phone: "+60 12-345 6789",
  emergencyContact: "Sarah Al-Farsi · +60 12-987 6543",
  accommodation: "Makkah Towers, Block C, Room 412",
  cardIssued: "12 Jun 2026",
  cardExpiry: "12 Jul 2026",
};

// Funding sources offered in the Add Funds sheet — mocked, nothing here
// ever touches a real payment network.
export const paymentMethods = [
  {
    id: "apple-pay",
    label: "Apple Pay",
    sub: "Face ID or Touch ID",
    icon: Fingerprint,
    badgeClass: "bg-ink text-paper",
  },
  {
    id: "mada",
    label: "mada",
    sub: "•••• 4471",
    icon: CreditCard,
    badgeClass: "bg-emerald text-white",
  },
  {
    id: "visa",
    label: "Visa",
    sub: "•••• 8823",
    icon: CreditCard,
    badgeClass: "bg-[#1a3fa3] text-white",
  },
  {
    id: "mastercard",
    label: "Mastercard",
    sub: "•••• 0192",
    icon: CreditCard,
    badgeClass: "bg-gradient-to-br from-[#eb5f27] to-[#f7a21b] text-white",
  },
];

// Preset amounts on the Add Funds sheet, plus a custom-amount option.
export const topUpPresets = [100, 250, 500, 1000];

// The Pilgrim Journey — how a Nusuk Card is used from issuance to refund.
// "type" drives the flow:
//   issue  -> no balance change, acknowledgment only
//   credit -> opens the full Add Funds sheet (method + amount are chosen there)
//   debit  -> a payment for a fixed amount, confirmed via the payment sheet
//   view   -> no balance change, opens the transaction history sheet
//   refund -> subtracts the *entire remaining balance* (amount is dynamic)
export const cardJourneySteps = [
  {
    id: "receive-card",
    label: "Receive Nusuk Card",
    merchant: "Nusuk Card Issuance",
    description: "Your card is issued and activated on arrival.",
    icon: CreditCard,
    type: "issue",
    amount: 0,
  },
  {
    id: "add-funds",
    label: "Add Funds",
    merchant: "Balance Top Up",
    description: "Add money using Apple Pay, mada, Visa, or Mastercard.",
    icon: PlusCircle,
    type: "credit",
    amount: null,
  },
  {
    id: "transport",
    label: "Transportation Payment",
    merchant: "Haramain Shuttle Co.",
    description: "Pay for shuttle transport between sites.",
    icon: Bus,
    type: "debit",
    amount: 45,
  },
  {
    id: "restaurant",
    label: "Restaurant Payment",
    merchant: "Al Baik Restaurant",
    description: "Pay for a meal near your accommodation.",
    icon: UtensilsCrossed,
    type: "debit",
    amount: 60,
  },
  {
    id: "hotel",
    label: "Hotel Payment",
    merchant: "Makkah Towers Hotel",
    description: "Settle your hotel stay for the group.",
    icon: BedDouble,
    type: "debit",
    amount: 280,
  },
  {
    id: "view-history",
    label: "View Transaction History",
    merchant: null,
    description: "Review everything you've spent so far.",
    icon: Receipt,
    type: "view",
    amount: 0,
  },
  {
    id: "refund",
    label: "Refund Remaining Balance",
    merchant: "Nusuk Card Refund",
    description: "Any unused balance is returned to you.",
    icon: Undo2,
    type: "refund",
    amount: null,
  },
];

// Home screen — mocked wallet balance and recent activity. Every
// transaction shares one schema: merchant, category, icon, amount,
// time, status, and the payment method used.
export const mockBalance = 115.0;

export const recentTransactions = [
  {
    id: "t1",
    merchant: "Makkah Towers Hotel",
    category: "Accommodation",
    icon: BedDouble,
    amount: -280,
    time: "Today, 4:12 PM",
    status: "Completed",
    method: "Nusuk Card",
  },
  {
    id: "t2",
    merchant: "Al Baik Restaurant",
    category: "Food & Dining",
    icon: UtensilsCrossed,
    amount: -60,
    time: "Today, 1:05 PM",
    status: "Completed",
    method: "Nusuk Card",
  },
  {
    id: "t3",
    merchant: "Haramain Shuttle Co.",
    category: "Transport",
    icon: Bus,
    amount: -45,
    time: "Today, 9:40 AM",
    status: "Completed",
    method: "Nusuk Card",
  },
  {
    id: "t4",
    merchant: "Balance Top Up",
    category: "Top up",
    icon: PlusCircle,
    amount: 500,
    time: "Yesterday, 6:30 PM",
    status: "Completed",
    method: "Apple Pay",
  },
  {
    id: "t5",
    merchant: "Nusuk Card Issuance",
    category: "Account",
    icon: CreditCard,
    amount: 0,
    time: "Yesterday, 2:00 PM",
    status: "Completed",
    method: "—",
  },
];

// Admin Dashboard — mocked operator-side view across all pilgrims.
export const adminStats = {
  activePilgrims: 18420,
  activeCards: 17985,
  totalBalance: 4218650,
  totalTransactions: 96214,
};

// A week of mocked transaction volume, for the dashboard's trend chart.
export const weeklyVolume = [
  { day: "Mon", value: 8210 },
  { day: "Tue", value: 9040 },
  { day: "Wed", value: 8670 },
  { day: "Thu", value: 10380 },
  { day: "Fri", value: 12950 },
  { day: "Sat", value: 11200 },
  { day: "Sun", value: 13640 },
];

export const adminTransactions = [
  {
    id: "TX-88231",
    pilgrim: "Ahmad Al-Farsi",
    group: "Group 14",
    type: "Hotel Payment",
    amount: -280,
    status: "Completed",
    method: "Nusuk Card",
    date: "Today, 4:12 PM",
  },
  {
    id: "TX-88230",
    pilgrim: "Fatimah Zahra",
    group: "Group 09",
    type: "Restaurant Payment",
    amount: -42,
    status: "Completed",
    method: "Nusuk Card",
    date: "Today, 4:05 PM",
  },
  {
    id: "TX-88229",
    pilgrim: "Yusuf Ibrahim",
    group: "Group 22",
    type: "Balance Top Up",
    amount: 500,
    status: "Completed",
    method: "Apple Pay",
    date: "Today, 3:58 PM",
  },
  {
    id: "TX-88228",
    pilgrim: "Layla Hassan",
    group: "Group 03",
    type: "Transportation Payment",
    amount: -45,
    status: "Pending",
    method: "Nusuk Card",
    date: "Today, 3:47 PM",
  },
  {
    id: "TX-88227",
    pilgrim: "Omar Siddiqui",
    group: "Group 14",
    type: "Refund",
    amount: -115,
    status: "Completed",
    method: "mada",
    date: "Today, 3:30 PM",
  },
  {
    id: "TX-88226",
    pilgrim: "Amina Bello",
    group: "Group 17",
    type: "Restaurant Payment",
    amount: -60,
    status: "Failed",
    method: "Nusuk Card",
    date: "Today, 3:22 PM",
  },
  {
    id: "TX-88225",
    pilgrim: "Khalid Mansour",
    group: "Group 09",
    type: "Hotel Payment",
    amount: -310,
    status: "Completed",
    method: "Nusuk Card",
    date: "Today, 3:10 PM",
  },
  {
    id: "TX-88224",
    pilgrim: "Noor Aziz",
    group: "Group 22",
    type: "Balance Top Up",
    amount: 300,
    status: "Completed",
    method: "Visa",
    date: "Today, 2:58 PM",
  },
];

// Alerts — mocked notification feed for the pilgrim.
export const initialAlerts = [
  {
    id: "a1",
    title: "Fajr prayer in 25 minutes",
    body: "Masjid al-Haram · main prayer hall",
    time: "6 min ago",
    category: "Prayer",
    icon: Clock,
    unread: true,
  },
  {
    id: "a2",
    title: "Hotel payment confirmed",
    body: "SAR 280.00 paid to Makkah Towers",
    time: "1 hour ago",
    category: "Payment",
    icon: CreditCard,
    unread: true,
  },
  {
    id: "a3",
    title: "High temperature advisory",
    body: "Expect 42°C in Mina today — stay hydrated",
    time: "3 hours ago",
    category: "Safety",
    icon: ShieldAlert,
    unread: true,
  },
  {
    id: "a4",
    title: "Group 14 checked in at Arafah",
    body: "18 of 20 members have arrived",
    time: "5 hours ago",
    category: "Group",
    icon: Users2,
    unread: false,
  },
  {
    id: "a5",
    title: "Balance topped up",
    body: "SAR 500.00 added to your Nusuk Card",
    time: "Yesterday",
    category: "Payment",
    icon: PlusCircle,
    unread: false,
  },
  {
    id: "a6",
    title: "Nusuk Card activated",
    body: "Your card is ready to use",
    time: "2 days ago",
    category: "Account",
    icon: BadgeCheck,
    unread: false,
  },
];
