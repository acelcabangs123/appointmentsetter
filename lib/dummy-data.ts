// Dummy data for the Appointment Setting Performance Dashboard

export const metricsData = {
  bookedCalls: 24,
  qualifiedPercent: 62.5,
  noShowPercent: 16.7,
  showRate: 83.3,
  revenue: 48750,
};

export const bookedCallsTrend = [
  { date: "May 11", calls: 18 },
  { date: "May 12", calls: 22 },
  { date: "May 13", calls: 20 },
  { date: "May 14", calls: 25 },
  { date: "May 15", calls: 21 },
  { date: "May 16", calls: 24 },
  { date: "May 17", calls: 19 },
  { date: "May 18", calls: 23 },
  { date: "May 19", calls: 26 },
  { date: "May 20", calls: 22 },
  { date: "May 21", calls: 24 },
];

export const appointmentsBySource = [
  { name: "Facebook Ads", value: 45.2, fill: "#3B82F6" },
  { name: "Google Ads", value: 28.6, fill: "#10B981" },
  { name: "Organic", value: 18.7, fill: "#F59E0B" },
  { name: "Referral", value: 7.1, fill: "#8B5CF6" },
  { name: "Other", value: 0.4, fill: "#6B7280" },
];

export const sellerLeaderboard = [
  {
    id: 1,
    name: "Alex B.",
    bookedCalls: 32,
    qualifiedPercent: 68.8,
    showRate: 84.4,
    noShowPercent: 17.2,
    revenue: 12450,
  },
  {
    id: 2,
    name: "Rajkumar",
    bookedCalls: 28,
    qualifiedPercent: 61.2,
    showRate: 82.1,
    noShowPercent: 19.2,
    revenue: 10320,
  },
  {
    id: 3,
    name: "Maria S.",
    bookedCalls: 24,
    qualifiedPercent: 58.2,
    showRate: 81.8,
    noShowPercent: 21.0,
    revenue: 8960,
  },
  {
    id: 4,
    name: "Ben J.",
    bookedCalls: 18,
    qualifiedPercent: 56.2,
    showRate: 80.0,
    noShowPercent: 23.0,
    revenue: 8750,
  },
];

export const sidebarMenuItems = [
  { id: "dashboard", label: "Seller Dashboard", icon: "layout-dashboard" },
  { id: "overview", label: "Overview", icon: "chart-bar", active: true },
  { id: "daily-activity", label: "Daily Activity", icon: "calendar" },
  { id: "leads", label: "Leads", icon: "users" },
  { id: "appointments", label: "Appointments", icon: "clock" },
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "reports", label: "Reports", icon: "file-text" },
  { id: "insights", label: "Insights", icon: "lightbulb" },
  { id: "settings2", label: "Settings", icon: "gear" },
];
