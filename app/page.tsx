"use client";

import { Sidebar } from "@/components/dashboard/sidebar";
import { MetricsCard } from "@/components/dashboard/metrics-card";
import { BookedCallsChart } from "@/components/dashboard/booked-calls-chart";
import { AppointmentsBySource } from "@/components/dashboard/appointments-by-source";
import { SellerLeaderboard } from "@/components/dashboard/seller-leaderboard";
import {
  metricsData,
  bookedCallsTrend,
  appointmentsBySource,
  sellerLeaderboard,
  sidebarMenuItems,
} from "@/lib/dummy-data";

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar items={sidebarMenuItems} />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Appointment Setting Performance Dashboard
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Aril 27, 2026
              </p>
            </div>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              ⚙️
            </button>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-5 gap-4 mb-8">
            <MetricsCard
              label="Booked Calls"
              value={metricsData.bookedCalls}
              trend="3.2% vs yesterday"
              trendDirection="up"
            />
            <MetricsCard
              label="Qualified %"
              value={`${metricsData.qualifiedPercent}%`}
              trend="1.2% vs yesterday"
              trendDirection="up"
            />
            <MetricsCard
              label="No-Show %"
              value={`${metricsData.noShowPercent}%`}
              trend="0.3% vs yesterday"
              trendDirection="down"
            />
            <MetricsCard
              label="Show Rate"
              value={`${metricsData.showRate}%`}
              trend="0.3% vs yesterday"
              trendDirection="up"
            />
            <MetricsCard
              label="Revenue"
              value={`$${metricsData.revenue.toLocaleString()}`}
              trend="3.2% vs yesterday"
              trendDirection="up"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <BookedCallsChart data={bookedCallsTrend} />
            <AppointmentsBySource data={appointmentsBySource} />
          </div>

          {/* Leaderboard */}
          <div>
            <SellerLeaderboard data={sellerLeaderboard} />
          </div>
        </div>
      </div>
    </div>
  );
}
