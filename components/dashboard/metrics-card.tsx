import { Card } from "@/components/ui/card";

interface MetricsCardProps {
  label: string;
  value: string | number;
  trend?: string;
  trendDirection?: "up" | "down";
}

export function MetricsCard({
  label,
  value,
  trend,
  trendDirection,
}: MetricsCardProps) {
  return (
    <Card className="bg-white p-6 rounded-lg border border-gray-200">
      <div className="flex flex-col gap-3">
        <p className="text-sm text-gray-600 font-medium">{label}</p>
        <div className="flex items-end gap-2">
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {trend && (
            <span
              className={`text-xs font-medium ${
                trendDirection === "up" ? "text-green-600" : "text-red-600"
              }`}
            >
              {trendDirection === "up" ? "↑" : "↓"} {trend}
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
