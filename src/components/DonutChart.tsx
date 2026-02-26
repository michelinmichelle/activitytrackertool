import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { Activity } from "@/data/activityData";

interface DonutChartProps {
  activities: Activity[];
  total: number;
}

interface TooltipPayloadItem {
  name: string;
  value: number;
  payload: {
    emoji: string;
    name: string;
    percentage: number;
    color: string;
  };
}

const CustomTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
}) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-800/95 backdrop-blur-sm border border-slate-600/50 rounded-xl px-4 py-3 shadow-2xl">
        <p className="text-white font-semibold text-sm">
          {data.emoji} {data.name}
        </p>
        <p className="text-slate-300 text-lg font-bold tabular-nums">
          {data.percentage}%
        </p>
      </div>
    );
  }
  return null;
};

export default function DonutChart({ activities, total }: DonutChartProps) {
  const filteredActivities = activities.filter((a) => a.percentage > 0);
  const isValid = total === 100;

  return (
    <div className="relative flex items-center justify-center">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={filteredActivities}
            cx="50%"
            cy="50%"
            innerRadius={75}
            outerRadius={120}
            paddingAngle={3}
            dataKey="percentage"
            nameKey="name"
            animationBegin={0}
            animationDuration={800}
            animationEasing="ease-out"
            stroke="none"
            cornerRadius={6}
          >
            {filteredActivities.map((entry) => (
              <Cell
                key={entry.id}
                fill={entry.color}
                className="drop-shadow-lg transition-all duration-300 hover:opacity-80"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Center label */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div
            className={`text-4xl font-bold tabular-nums transition-colors duration-300 ${
              isValid ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {total}%
          </div>
          <div className="text-slate-400 text-sm mt-1">
            {isValid ? "✅ Perfect!" : total > 100 ? "⚠️ Over budget" : "⬆️ Add more"}
          </div>
        </div>
      </div>
    </div>
  );
}